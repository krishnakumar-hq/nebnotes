/**
 * Calendar Engine for NEB Notes Nepal
 * High-performance, accurate bilingual Nepali–English calendar engine.
 * Supports Bikram Sambat (वि.सं.) and Gregorian (A.D.) systems.
 * Engineered for Nepal Standard Time (UTC+05:45, Asia/Kathmandu).
 */

import { NepaliDate } from 'nepdate-core';
import { info as getPatroInfo, coverage as getPatroCoverage } from 'nepdate-patro';
import {
  CalendarEventCategory,
  CalendarEventItem,
  CalendarHolidayClassification,
  CalendarHolidayScope,
  CalendarLanguage,
  CalendarSystemMode,
  DayCellData,
  DayDetailInfo,
  MonthGridData,
  SearchFilterOptions,
  SearchResultItem,
  SolarTimes,
  TithiDetails,
  VerificationStatus,
} from '../types/calendar';
import { ACADEMIC_CALENDAR_EVENTS } from '../data/academicCalendar';

// ==========================================
// 1. CONSTANTS & LOCALIZATION
// ==========================================

export const BS_MONTHS_NE = [
  'वैशाख',
  'जेठ',
  'असार',
  'साउन',
  'भदौ',
  'असोज',
  'कात्तिक',
  'मंसिर',
  'पुस',
  'माघ',
  'फागुन',
  'चैत',
] as const;

export const BS_MONTHS_EN = [
  'Baishakh',
  'Jestha',
  'Ashadh',
  'Shrawan',
  'Bhadra',
  'Ashwin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
] as const;

export const AD_MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const AD_MONTHS_NE = [
  'जनवरी',
  'फेब्रुअरी',
  'मार्च',
  'अप्रिल',
  'मे',
  'जुन',
  'जुलाई',
  'अगस्ट',
  'सेप्टेम्बर',
  'अक्टोबर',
  'नोभेम्बर',
  'डिसेम्बर',
] as const;

export const WEEKDAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const WEEKDAYS_NE = [
  'आइतबार',
  'सोमबार',
  'मंगलबार',
  'बुधबार',
  'बिहीबार',
  'शुक्रबार',
  'शनिबार',
] as const;

export const WEEKDAYS_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const WEEKDAYS_SHORT_NE = ['आइत', 'सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि'] as const;

export const NEPALI_NUMERALS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;

export function toNepaliDigits(input: number | string): string {
  return String(input)
    .split('')
    .map((char) => {
      const digit = parseInt(char, 10);
      return !isNaN(digit) && char >= '0' && char <= '9' ? NEPALI_NUMERALS[digit] : char;
    })
    .join('');
}

export function parseNepaliDigits(input: string): string {
  const map: Record<string, string> = {
    '०': '0',
    '१': '1',
    '२': '2',
    '३': '3',
    '४': '4',
    '५': '5',
    '६': '6',
    '७': '7',
    '८': '8',
    '९': '9',
  };
  return input
    .split('')
    .map((char) => (map[char] !== undefined ? map[char] : char))
    .join('');
}

// Pre-computed days in month for popular years (BS 2075 to 2085)
export const BS_MONTH_DAYS: Record<number, number[]> = {};
for (let y = 2070; y <= 2090; y++) {
  try {
    const days: number[] = [];
    for (let m = 1; m <= 12; m++) {
      days.push(NepaliDate.of(y, m, 1).monthLength);
    }
    BS_MONTH_DAYS[y] = days;
  } catch {
    // Fallback if year out of bounds
  }
}

// ==========================================
// 2. ASTRONOMICAL CALCULATIONS (Kathmandu UTC+05:45)
// ==========================================

const KATHMANDU_LAT = 27.7172;
const KATHMANDU_LNG = 85.324;
const NEPAL_TZ_OFFSET = 5.75; // UTC+05:45

/**
 * Calculate NOAA solar times (Sunrise & Sunset) for Kathmandu coordinates
 */
export function getKathmanduSolarTimes(yearAD: number, monthAD: number, dayAD: number): SolarTimes {
  const d = new Date(Date.UTC(yearAD, monthAD - 1, dayAD));
  const dayOfYear = Math.floor((d.getTime() - Date.UTC(yearAD, 0, 0)) / 86400000);
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const eqtime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma);

  const latRad = (KATHMANDU_LAT * Math.PI) / 180;
  const zenith = (90.833 * Math.PI) / 180; // standard 90° 50' accounting for atmospheric refraction
  const cosHA =
    Math.cos(zenith) / (Math.cos(latRad) * Math.cos(decl)) -
    Math.tan(latRad) * Math.tan(decl);

  if (cosHA < -1 || cosHA > 1) {
    return {
      sunriseEn: '06:30 AM',
      sunriseNe: 'बिहान ६:३०',
      sunsetEn: '05:30 PM',
      sunsetNe: 'साँझ ५:३०',
      location: 'Kathmandu (UTC+05:45)',
    };
  }

  const ha = (Math.acos(cosHA) * 180) / Math.PI;
  const timeOffset = 4 * KATHMANDU_LNG - 60 * NEPAL_TZ_OFFSET;
  const tSunrise = 720 - 4 * ha - eqtime - timeOffset;
  const tSunset = 720 + 4 * ha - eqtime - timeOffset;

  const formatMinutesEn = (min: number): string => {
    const totalMin = Math.round(min);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ampm}`;
  };

  const formatMinutesNe = (min: number): string => {
    const totalMin = Math.round(min);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    const period = h < 12 ? 'बिहान' : h < 17 ? 'दिउँसो' : 'साँझ';
    const h12 = h % 12 || 12;
    return `${period} ${toNepaliDigits(h12)}:${toNepaliDigits(String(m).padStart(2, '0'))}`;
  };

  return {
    sunriseEn: formatMinutesEn(tSunrise),
    sunriseNe: formatMinutesNe(tSunrise),
    sunsetEn: formatMinutesEn(tSunset),
    sunsetNe: formatMinutesNe(tSunset),
    location: 'Kathmandu (UTC+05:45)',
  };
}

/**
 * Calculate Kathmandu sunrise in UTC fractional hours from midnight
 */
export function getKathmanduSunriseUtcHours(yearAD: number, monthAD: number, dayAD: number): number {
  const d = new Date(Date.UTC(yearAD, monthAD - 1, dayAD));
  const dayOfYear = Math.floor((d.getTime() - Date.UTC(yearAD, 0, 0)) / 86400000);
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const eqtime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma);

  const latRad = (KATHMANDU_LAT * Math.PI) / 180;
  const zenith = (90.833 * Math.PI) / 180; // standard 90° 50' accounting for atmospheric refraction
  const cosHA =
    Math.cos(zenith) / (Math.cos(latRad) * Math.cos(decl)) -
    Math.tan(latRad) * Math.tan(decl);

  if (cosHA < -1 || cosHA > 1) {
    return 6.0 - NEPAL_TZ_OFFSET; // fallback ~06:00 AM local sunrise -> 0.25h UTC
  }

  const ha = (Math.acos(cosHA) * 180) / Math.PI;
  const timeOffset = 4 * KATHMANDU_LNG - 60 * NEPAL_TZ_OFFSET;
  const tSunriseMinutesLocal = 720 - 4 * ha - eqtime - timeOffset;
  const tSunriseMinutesUtc = tSunriseMinutesLocal - 60 * NEPAL_TZ_OFFSET;
  return tSunriseMinutesUtc / 60;
}

/**
 * Lunar elongation from Sun at Kathmandu sunrise to determine Paksha & astronomical lunar day
 */
export function getLunarElongationAtSunrise(yearAD: number, monthAD: number, dayAD: number): number {
  const a = Math.floor((14 - monthAD) / 12);
  const y = yearAD + 4800 - a;
  const m = monthAD + 12 * a - 3;
  const jdn =
    dayAD +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;

  // Correct Julian Date at Kathmandu local sunrise:
  // JDN is at 12:00:00 UTC (noon). Midnight 00:00:00 UTC is (JDN - 0.5).
  // Adding the UTC fractional day of local sunrise gives the exact Julian instant.
  const sunriseUtcHours = getKathmanduSunriseUtcHours(yearAD, monthAD, dayAD);
  const jdInstant = jdn - 0.5 + (sunriseUtcHours / 24.0);
  const T = (jdInstant - 2451545.0) / 36525;

  const D = 297.85036 + 445267.11148 * T - 0.0019142 * T * T + (T * T * T) / 189474;
  const M = 357.52772 + 35999.05034 * T - 0.0001603 * T * T - (T * T * T) / 300000;
  const Mprime = 134.96298 + 477198.867398 * T + 0.0086972 * T * T + (T * T * T) / 56250;

  const dRad = (D * Math.PI) / 180;
  const mRad = (M * Math.PI) / 180;
  const mpRad = (Mprime * Math.PI) / 180;

  let elongation =
    D +
    6.289 * Math.sin(mpRad) -
    1.274 * Math.sin(2 * dRad - mpRad) +
    0.658 * Math.sin(2 * dRad) -
    0.214 * Math.sin(2 * mpRad) -
    0.186 * Math.sin(mRad);

  elongation = ((elongation % 360) + 360) % 360;
  return elongation;
}

// ==========================================
// 3. TITHI & PANCHANGA RESOLVER
// ==========================================

const TITHI_NAMES_NP = [
  'प्रतिपदा',
  'द्वितीया',
  'तृतीया',
  'चतुर्थी',
  'पञ्चमी',
  'षष्ठी',
  'सप्तमी',
  'अष्टमी',
  'नवमी',
  'दशमी',
  'एकादशी',
  'द्वादशी',
  'त्रयोदशी',
  'चतुर्दशी',
  'पूर्णिमा',
  'प्रतिपदा',
  'द्वितीया',
  'तृतीया',
  'चतुर्थी',
  'पञ्चमी',
  'षष्ठी',
  'सप्तमी',
  'अष्टमी',
  'नवमी',
  'दशमी',
  'एकादशी',
  'द्वादशी',
  'त्रयोदशी',
  'चतुर्दशी',
  'औंसी',
];

const TITHI_NAMES_EN = [
  'Pratipada',
  'Dwitiya',
  'Tritiya',
  'Chaturthi',
  'Panchami',
  'Shasthi',
  'Saptami',
  'Ashtami',
  'Navami',
  'Dashami',
  'Ekadashi',
  'Dwadashi',
  'Trayodashi',
  'Chaturdashi',
  'Purnima',
  'Pratipada',
  'Dwitiya',
  'Tritiya',
  'Chaturthi',
  'Panchami',
  'Shasthi',
  'Saptami',
  'Ashtami',
  'Navami',
  'Dashami',
  'Ekadashi',
  'Dwadashi',
  'Trayodashi',
  'Chaturdashi',
  'Amavasya (Aunsi)',
];

export function resolveTithi(
  bsDate: NepaliDate,
  adDate: { year: number; month: number; day: number }
): TithiDetails {
  const patroInfo = getPatroInfo(bsDate);
  const elongation = getLunarElongationAtSunrise(adDate.year, adDate.month, adDate.day);
  const isShukla = elongation < 180;
  const paksha: 'Shukla' | 'Krishna' = isShukla ? 'Shukla' : 'Krishna';
  const pakshaNe = isShukla ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष';
  const pakshaEn = isShukla ? 'Shukla Paksha (Waxing)' : 'Krishna Paksha (Waning)';

  if (patroInfo.tithi && patroInfo.tithi.np) {
    const rawNp = patroInfo.tithi.np;
    const isKshaya = rawNp.includes('*') || rawNp.includes('क्षय');
    const cleanNp = rawNp.replace(/[*()]/g, '').trim();
    const cleanEn = patroInfo.tithi.en ? patroInfo.tithi.en.replace(/[*()]/g, '').trim() : '';

    // Determine lunar day number 1..15 aligned with official Tithi name
    const tithiMapNp: Record<string, number> = {
      'प्रतिपदा': 1,
      'द्वितीया': 2,
      'तृतीया': 3,
      'चतुर्थी': 4,
      'पञ्चमी': 5,
      'पंचमी': 5,
      'षष्ठी': 6,
      'सप्तमी': 7,
      'अष्टमी': 8,
      'नवमी': 9,
      'दशमी': 10,
      'एकादशी': 11,
      'द्वादशी': 12,
      'त्रयोदशी': 13,
      'चतुर्दशी': 14,
      'पूर्णिमा': 15,
      'पुर्णिमा': 15,
      'औंसी': 15,
      'अमावस्या': 15,
    };

    let lunarDay = Math.floor((elongation % 180) / 12) + 1;
    for (const [key, num] of Object.entries(tithiMapNp)) {
      if (cleanNp.includes(key)) {
        lunarDay = num;
        break;
      }
    }

    return {
      nameNe: rawNp,
      nameEn: cleanEn || TITHI_NAMES_EN[lunarDay - 1],
      paksha,
      pakshaNe,
      pakshaEn,
      lunarDay,
      isKshaya,
      status: 'official',
      basis: 'Nepal Panchanga Nirnayak Bikas Samiti Approved Almanac',
    };
  }

  // Outside coverage: calculated astronomical tithi
  const tithiIndex = Math.floor(elongation / 12);
  const lunarDay = (tithiIndex % 15) + 1;
  const nameNe = TITHI_NAMES_NP[tithiIndex] || 'तिथि';
  const nameEn = TITHI_NAMES_EN[tithiIndex] || 'Tithi';

  return {
    nameNe,
    nameEn,
    paksha,
    pakshaNe,
    pakshaEn,
    lunarDay,
    status: 'provisional',
    basis: 'Calculated Astronomical Udaya-Tithi (Kathmandu Sunrise)',
  };
}

// ==========================================
// 4. NEPAL SAMBAT RESOLVER
// ==========================================

export const NEPAL_SAMBAT_TRANSITIONS: Record<
  number,
  {
    transitionDayKartik: number;
    newYearNS: number;
    adDate: string;
    status: VerificationStatus;
    source: string;
  }
> = {
  2077: {
    transitionDayKartik: 30,
    newYearNS: 1141,
    adDate: '2020-11-15',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti',
  },
  2078: {
    transitionDayKartik: 19,
    newYearNS: 1142,
    adDate: '2021-11-05',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti',
  },
  2079: {
    transitionDayKartik: 9,
    newYearNS: 1143,
    adDate: '2022-10-26',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti',
  },
  2080: {
    transitionDayKartik: 28,
    newYearNS: 1144,
    adDate: '2023-11-14',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti',
  },
  2081: {
    transitionDayKartik: 17,
    newYearNS: 1145,
    adDate: '2024-11-02',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti / MOHA Gazette',
  },
  2082: {
    transitionDayKartik: 5,
    newYearNS: 1146,
    adDate: '2025-10-22',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti / MOHA Gazette',
  },
  2083: {
    transitionDayKartik: 24,
    newYearNS: 1147,
    adDate: '2026-11-10',
    status: 'official',
    source: 'Nepal Panchanga Nirnayak Bikas Samiti Notice aa_m1iiwru.pdf / MOHA Gazette',
  },
  2084: {
    transitionDayKartik: 14,
    newYearNS: 1148,
    adDate: '2027-10-31',
    status: 'provisional',
    source: 'Astronomical Kartik Shukla Pratipada Calculation',
  },
};

export function resolveNepalSambat(yearBS: number, monthBS: number, dayBS: number): {
  year: number;
  yearNe: string;
  label: string;
  status: VerificationStatus;
  basis: string;
} {
  const transition = NEPAL_SAMBAT_TRANSITIONS[yearBS];

  if (transition) {
    let nsYear: number;
    if (monthBS < 7) {
      nsYear = yearBS - 937;
    } else if (monthBS > 7) {
      nsYear = yearBS - 936;
    } else {
      // Month is Kartik (month 7)
      nsYear = dayBS >= transition.transitionDayKartik ? yearBS - 936 : yearBS - 937;
    }

    return {
      year: nsYear,
      yearNe: toNepaliDigits(nsYear),
      label: `नेपाल संवत् ${toNepaliDigits(nsYear)} (N.S. ${nsYear})`,
      status: transition.status,
      basis: `${transition.source} (Kartik ${transition.transitionDayKartik}, ${yearBS} BS)`,
    };
  }

  // Outside verified transitions table: provide provisional calculation
  const defaultTransitionDay = 18;
  let nsYear: number;
  if (monthBS < 7) {
    nsYear = yearBS - 937;
  } else if (monthBS > 7) {
    nsYear = yearBS - 936;
  } else {
    nsYear = dayBS >= defaultTransitionDay ? yearBS - 936 : yearBS - 937;
  }

  return {
    year: nsYear,
    yearNe: toNepaliDigits(nsYear),
    label: `नेपाल संवत् ${toNepaliDigits(nsYear)} (N.S. ${nsYear}) [Provisional]`,
    status: 'provisional',
    basis: 'Provisional astronomical projection (Year outside verified gazette table)',
  };
}

// ==========================================
// 5. EVENT CLASSIFIER & PROVENANCE
// ==========================================

export function classifyEvent(
  rawEvent: { np: string; en: string },
  isPatroPublicHoliday: boolean,
  bsDate: NepaliDate,
  adDate: { year: number; month: number; day: number }
): CalendarEventItem {
  const title = rawEvent.en || rawEvent.np;
  const nepaliTitle = rawEvent.np;

  const isVerifiedCalendarYear = bsDate.year >= 2077 && bsDate.year <= 2083;
  // Future Patro flags are projections until MOHA publishes that year's gazetted list.
  const isOfficialPatroPublicHoliday = isPatroPublicHoliday && isVerifiedCalendarYear;

  let scope: CalendarHolidayScope = 'Nationwide';
  let holidayClassification: CalendarHolidayClassification = 'Religious Observance';
  let category: CalendarEventCategory = 'Religious Festivals';

  const lowerTitle = title.toLowerCase();
  const lowerNp = nepaliTitle.toLowerCase();

  const isValley =
    lowerTitle.includes('kathmandu valley') ||
    lowerTitle.includes('indra jatra') ||
    lowerTitle.includes('ghode jatra') ||
    lowerTitle.includes('bhoto jatra') ||
    lowerNp.includes('काठमाडौं उपत्यका') ||
    lowerNp.includes('उपत्यका बिदा') ||
    lowerNp.includes('इन्द्र जात्रा') ||
    lowerNp.includes('घोडेजात्रा') ||
    lowerNp.includes('भोटो जात्रा');

  const isWomen =
    lowerTitle.includes('women') ||
    lowerTitle.includes('female employees') ||
    lowerNp.includes('महिला') ||
    lowerNp.includes('तीज') ||
    lowerNp.includes('जितिया');

  const isCommunity =
    lowerTitle.includes('only') ||
    lowerTitle.includes('kirat') ||
    lowerTitle.includes('sikh') ||
    lowerTitle.includes('tharu') ||
    lowerTitle.includes('newar') ||
    lowerTitle.includes('gai jatra') ||
    lowerTitle.includes('mha puja') ||
    lowerTitle.includes('yomari') ||
    lowerTitle.includes('jyapu') ||
    lowerTitle.includes('chhath') ||
    lowerTitle.includes('maghi') ||
    lowerTitle.includes('losar') ||
    lowerTitle.includes('lhosar') ||
    lowerTitle.includes('udhhauli') ||
    lowerTitle.includes('udhouli') ||
    lowerTitle.includes('gaura') ||
    lowerTitle.includes('siruwa') ||
    lowerTitle.includes('eid') ||
    lowerTitle.includes('bakr') ||
    lowerNp.includes('मात्र') ||
    lowerNp.includes('मुस्लिम') ||
    lowerNp.includes('थारु') ||
    lowerNp.includes('ल्होसार') ||
    lowerNp.includes('ल्होछार') ||
    lowerNp.includes('गाईजात्रा') ||
    lowerNp.includes('म्हः पूजा') ||
    lowerNp.includes('उधौली');

  const isRegionalFestival =
    lowerTitle.includes('hilly district') ||
    lowerTitle.includes('mountain district') ||
    lowerTitle.includes('terai district') ||
    lowerTitle.includes('fagu purnima') ||
    lowerTitle.includes('holi') ||
    lowerNp.includes('पहाडी जिल्ला') ||
    lowerNp.includes('हिमाली जिल्ला') ||
    lowerNp.includes('तराई जिल्ला') ||
    lowerNp.includes('फागु पूर्णिमा');

  const isNationalDay =
    lowerTitle.includes('day') ||
    lowerTitle.includes('new year') ||
    lowerTitle.includes('republic') ||
    lowerTitle.includes('democracy') ||
    lowerTitle.includes('martyrs') ||
    lowerTitle.includes('constitution') ||
    lowerNp.includes('दिवस') ||
    lowerNp.includes('जयन्ती');

  if (isValley) {
    scope = 'Kathmandu Valley';
    holidayClassification = isVerifiedCalendarYear ? 'Regional Holiday (Kathmandu Valley)' : 'Religious Observance';
    category = isOfficialPatroPublicHoliday ? 'Public Holidays' : 'Cultural Events';
  } else if (isWomen) {
    scope = 'Women Only';
    holidayClassification = isVerifiedCalendarYear ? 'Women-Specific Holiday' : 'Religious Observance';
    category = isOfficialPatroPublicHoliday ? 'Public Holidays' : 'Religious Festivals';
  } else if (isRegionalFestival) {
    scope = 'Regional';
    holidayClassification = isVerifiedCalendarYear ? 'Community-Specific Holiday' : 'Religious Observance';
    category = isOfficialPatroPublicHoliday ? 'Public Holidays' : 'Cultural Events';
  } else if (isCommunity) {
    scope = 'Community Specific';
    holidayClassification = isVerifiedCalendarYear ? 'Community-Specific Holiday' : 'Religious Observance';
    category = isOfficialPatroPublicHoliday ? 'Public Holidays' : 'Cultural Events';
  } else if (isOfficialPatroPublicHoliday) {
    scope = 'Nationwide';
    holidayClassification = 'Nationwide Public Holiday';
    category = 'Public Holidays';
  } else if (isNationalDay) {
    scope = 'Nationwide';
    holidayClassification = isVerifiedCalendarYear ? 'National / International Day' : 'Religious Observance';
    category = 'National Observances';
  } else if (lowerTitle.includes('brata') || lowerNp.includes('व्रत') || lowerNp.includes('पूजा')) {
    scope = 'Nationwide';
    holidayClassification = 'Religious Observance';
    category = 'Religious Festivals';
  }

  const isoDate = `${adDate.year}-${String(adDate.month).padStart(2, '0')}-${String(adDate.day).padStart(2, '0')}`;
  const dateBS = `${toNepaliDigits(bsDate.year)} ${BS_MONTHS_NE[bsDate.month - 1]} ${toNepaliDigits(bsDate.day)}`;
  const dateAD = `${AD_MONTHS_EN[adDate.month - 1]} ${adDate.day}, ${adDate.year}`;

  // A future year is never labelled as a gazetted holiday before MOHA publishes its notice.
  let officialSource = 'Nepal Panchanga Nirnayak Bikas Samiti Approved Almanac';
  let sourceUrl: string | undefined = 'https://npns.gov.np/';
  let verificationStatus: VerificationStatus = 'official';

  if (!isVerifiedCalendarYear) {
    officialSource = 'Projected Astronomical / Observance Calendar';
    sourceUrl = undefined;
    verificationStatus = 'provisional';
  } else if (isOfficialPatroPublicHoliday) {
    officialSource = 'Government of Nepal, Ministry of Home Affairs (MOHA) Gazette';
    sourceUrl = 'https://moha.gov.np/en/page/government-and-public-holidays-in-2083';
    verificationStatus = 'official';
  } else if (holidayClassification === 'National / International Day') {
    officialSource = 'National / UN Observance Calendar Record';
    sourceUrl = undefined;
    verificationStatus = 'cross_checked';
  }

  return {
    id: `ev-${bsDate.year}-${bsDate.month}-${bsDate.day}-${title.replace(/\s+/g, '-').toLowerCase().slice(0, 30)}`,
    title,
    nepaliTitle,
    category,
    scope,
    holidayClassification,
    isPublicHoliday: isOfficialPatroPublicHoliday,
    dateBS,
    dateAD,
    isoDate,
    yearBS: bsDate.year,
    monthBS: bsDate.month,
    dayBS: bsDate.day,
    yearAD: adDate.year,
    monthAD: adDate.month,
    dayAD: adDate.day,
    officialSource,
    sourceUrl,
    lastVerifiedDate: '2026-12-31',
    verificationStatus,
    description: isVerifiedCalendarYear
      ? `${nepaliTitle} (${title}) observed in Nepal under the published calendar / government holiday record.`
      : `${nepaliTitle} (${title}) is a provisional 2084 B.S. observance date. It is not a confirmed government-office or school holiday until the 2084 MOHA notice is published.`,
  };
}

// ==========================================
// 6. COMPREHENSIVE DAILY DETAIL BUILDER
// ==========================================

export function getDailyCalendarInfo(yearBS: number, monthBS: number, dayBS: number): DayDetailInfo {
  const bsDate = NepaliDate.of(yearBS, monthBS, dayBS);
  const adDate = bsDate.toGregorian();
  const weekday = bsDate.weekday; // 0 = Sunday, 6 = Saturday
  const isWeeklyHoliday = weekday === 6; // Saturday is standard weekly holiday in Nepal (साप्ताहिक बिदा)

  const patroInfo = getPatroInfo(bsDate);
  const tithi = resolveTithi(bsDate, adDate);
  const solarTimes = getKathmanduSolarTimes(adDate.year, adDate.month, adDate.day);
  const nepalSambat = resolveNepalSambat(yearBS, monthBS, dayBS);

  const monthNameEnBS = BS_MONTHS_EN[monthBS - 1];
  const monthNameNeBS = BS_MONTHS_NE[monthBS - 1];
  const monthNameEnAD = AD_MONTHS_EN[adDate.month - 1];
  const monthNameNeAD = AD_MONTHS_NE[adDate.month - 1];

  const weekdayEn = WEEKDAYS_EN[weekday];
  const weekdayNe = WEEKDAYS_NE[weekday];

  const formattedBS_EN = `${dayBS} ${monthNameEnBS} ${yearBS}, ${weekdayEn}`;
  const formattedBS_NE = `${toNepaliDigits(yearBS)} ${monthNameNeBS} ${toNepaliDigits(String(dayBS).padStart(2, '0'))}, ${weekdayNe}`;

  const formattedAD_EN = `${weekdayEn}, ${adDate.day} ${monthNameEnAD} ${adDate.year}`;
  const formattedAD_NE = `${toNepaliDigits(adDate.year)} ${monthNameNeAD} ${toNepaliDigits(adDate.day)}, ${weekdayNe}`;
  const isoDate = `${adDate.year}-${String(adDate.month).padStart(2, '0')}-${String(adDate.day).padStart(2, '0')}`;

  // Map Patro events
  const events: CalendarEventItem[] = patroInfo.events.map((ev) =>
    classifyEvent(ev, patroInfo.isPublicHoliday && yearBS >= 2077 && yearBS <= 2083, bsDate, adDate)
  );

  // Merge Academic and Board Examination Milestones and Multi-day Holiday Windows
  const matchedAcademic = ACADEMIC_CALENDAR_EVENTS.filter((e) => {
    if (e.startIsoDate && e.endIsoDate) {
      return isoDate >= e.startIsoDate && isoDate <= e.endIsoDate;
    }
    if (e.isoDate === isoDate) {
      return true;
    }
    return (
      e.yearBS === yearBS &&
      e.monthBS === monthBS &&
      e.dayBS !== undefined &&
      e.dayBS === dayBS
    );
  });

  for (const ac of matchedAcademic) {
    if (!events.some((e) => e.title === ac.title || e.id === ac.id)) {
      events.push({
        id: ac.id,
        title: ac.title,
        nepaliTitle: ac.nepaliTitle || ac.title,
        category:
          ac.category === 'Public Holidays'
            ? 'Public Holidays'
            : ac.category === 'Board Examinations'
            ? 'Board Examinations'
            : ac.category === 'Religious Festivals'
            ? 'Religious Festivals'
            : ac.category === 'National Observances'
            ? 'National Observances'
            : ac.category === 'Cultural Events'
            ? 'Cultural Events'
            : ac.category === 'Results'
            ? 'Results'
            : 'Academic Deadlines',
        scope: ac.scope as CalendarHolidayScope,
        holidayClassification:
          ac.category === 'Public Holidays'
            ? ac.scope === 'Women Only'
              ? 'Women-Specific Holiday'
              : ac.scope === 'Kathmandu Valley Only'
              ? 'Regional Holiday (Kathmandu Valley)'
              : ac.scope === 'Religious Community Specific' || ac.scope === 'Provincial / Community'
              ? 'Community-Specific Holiday'
              : 'Nationwide Public Holiday'
            : ac.category === 'Religious Festivals' || ac.category === 'Cultural Events'
            ? 'Religious Observance'
            : ac.category === 'National Observances'
            ? 'National / International Day'
            : 'Academic Milestone',
        status: ac.status,
        isPublicHoliday: ac.category === 'Public Holidays' && yearBS >= 2077 && yearBS <= 2083,
        isWeeklyHoliday,
        dateBS: ac.dateBS,
        dateAD: ac.dateAD,
        isoDate: ac.isoDate,
        startIsoDate: ac.startIsoDate,
        endIsoDate: ac.endIsoDate,
        yearBS,
        monthBS,
        dayBS,
        yearAD: adDate.year,
        monthAD: adDate.month,
        dayAD: adDate.day,
        officialSource: ac.officialSource,
        sourceUrl: ac.sourceUrl,
        lastVerifiedDate: ac.lastVerifiedDate,
        verificationStatus: ac.verificationStatus || 'official',
        description: ac.description,
        applicableGrade: ac.applicableGrade,
      });
    }
  }

  // Check if today matches live Nepal date
  const todayKathmandu = NepaliDate.today('Asia/Kathmandu');
  const isToday =
    todayKathmandu.year === yearBS &&
    todayKathmandu.month === monthBS &&
    todayKathmandu.day === dayBS;

  // Separate Gazetted Public Holiday from Saturday Weekly Holiday
  const primaryHoliday = events.find((e) => e.isPublicHoliday);
  const isVerifiedCalendarYear = yearBS >= 2077 && yearBS <= 2083;\n  const isPublicHoliday = isVerifiedCalendarYear && (Boolean(primaryHoliday) || patroInfo.isPublicHoliday);

  let holidayClassification = primaryHoliday?.holidayClassification;
  if (!holidayClassification) {
    if (isWeeklyHoliday) {
      holidayClassification = 'Weekly Holiday (शनिवार)';
    } else {
      const topEvent = events[0];
      if (topEvent) {
        holidayClassification = topEvent.holidayClassification;
      }
    }
  }

  return {
    yearBS,
    monthBS,
    dayBS,
    monthNameEnBS,
    monthNameNeBS,
    formattedBS_EN,
    formattedBS_NE,
    yearAD: adDate.year,
    monthAD: adDate.month,
    dayAD: adDate.day,
    monthNameEnAD,
    monthNameNeAD,
    formattedAD_EN,
    formattedAD_NE,
    isoDate,
    weekday,
    weekdayEn,
    weekdayNe,
    tithi,
    solarTimes,
    nepalSambat,
    isPublicHoliday,
    isWeeklyHoliday,
    holidayClassification,
    events,
    isToday,
    verificationStatus: tithi.status,
  };
}

export function getDailyCalendarInfoFromAD(yearAD: number, monthAD: number, dayAD: number): DayDetailInfo {
  const bsDate = NepaliDate.fromGregorian({ year: yearAD, month: monthAD, day: dayAD });
  return getDailyCalendarInfo(bsDate.year, bsDate.month, bsDate.day);
}

// ==========================================
// 7. CALENDAR GRID GENERATORS (BS & AD MODES)
// ==========================================

/**
 * Generate 7-column month grid for Bikram Sambat Mode
 */
export function generateBSMonthGrid(
  yearBS: number,
  monthBS: number,
  selectedDay?: number
): MonthGridData {
  const firstOfMonth = NepaliDate.of(yearBS, monthBS, 1);
  const totalDays = firstOfMonth.monthLength;
  const startWeekday = firstOfMonth.weekday; // 0 = Sunday

  const days: DayCellData[] = [];

  // Previous month padding days
  if (startWeekday > 0) {
    const prevMonth = monthBS === 1 ? 12 : monthBS - 1;
    const prevYear = monthBS === 1 ? yearBS - 1 : yearBS;
    const prevMonthLen = NepaliDate.of(prevYear, prevMonth, 1).monthLength;
    for (let i = startWeekday - 1; i >= 0; i--) {
      const pDay = prevMonthLen - i;
      const dayInfo = getDailyCalendarInfo(prevYear, prevMonth, pDay);
      days.push({
        ...dayInfo,
        isCurrentMonth: false,
        isSelected: false,
      });
    }
  }

  // Current month days
  for (let d = 1; d <= totalDays; d++) {
    const dayInfo = getDailyCalendarInfo(yearBS, monthBS, d);
    days.push({
      ...dayInfo,
      isCurrentMonth: true,
      isSelected: selectedDay !== undefined ? selectedDay === d : dayInfo.isToday,
    });
  }

  // Next month padding to fill complete grid weeks (multiples of 7)
  const remaining = (7 - (days.length % 7)) % 7;
  if (remaining > 0) {
    const nextMonth = monthBS === 12 ? 1 : monthBS + 1;
    const nextYear = monthBS === 12 ? yearBS + 1 : yearBS;
    for (let d = 1; d <= remaining; d++) {
      const dayInfo = getDailyCalendarInfo(nextYear, nextMonth, d);
      days.push({
        ...dayInfo,
        isCurrentMonth: false,
        isSelected: false,
      });
    }
  }

  return {
    systemMode: 'BS',
    year: yearBS,
    month: monthBS,
    monthNameEn: BS_MONTHS_EN[monthBS - 1],
    monthNameNe: BS_MONTHS_NE[monthBS - 1],
    totalDays,
    startWeekday,
    days,
  };
}

/**
 * Generate 7-column month grid for Gregorian (A.D.) Mode
 */
export function generateADMonthGrid(
  yearAD: number,
  monthAD: number,
  selectedDay?: number
): MonthGridData {
  // Days in Gregorian month
  const totalDays = new Date(Date.UTC(yearAD, monthAD, 0)).getUTCDate();
  const firstDate = new Date(Date.UTC(yearAD, monthAD - 1, 1));
  const startWeekday = firstDate.getUTCDay(); // 0 = Sunday

  const days: DayCellData[] = [];

  // Previous month padding
  if (startWeekday > 0) {
    const prevMonth = monthAD === 1 ? 12 : monthAD - 1;
    const prevYear = monthAD === 1 ? yearAD - 1 : yearAD;
    const prevMonthDays = new Date(Date.UTC(prevYear, prevMonth, 0)).getUTCDate();
    for (let i = startWeekday - 1; i >= 0; i--) {
      const pDay = prevMonthDays - i;
      const dayInfo = getDailyCalendarInfoFromAD(prevYear, prevMonth, pDay);
      days.push({
        ...dayInfo,
        isCurrentMonth: false,
        isSelected: false,
      });
    }
  }

  // Current month days
  for (let d = 1; d <= totalDays; d++) {
    const dayInfo = getDailyCalendarInfoFromAD(yearAD, monthAD, d);
    days.push({
      ...dayInfo,
      isCurrentMonth: true,
      isSelected: selectedDay !== undefined ? selectedDay === d : dayInfo.isToday,
    });
  }

  // Next month padding
  const remaining = (7 - (days.length % 7)) % 7;
  if (remaining > 0) {
    const nextMonth = monthAD === 12 ? 1 : monthAD + 1;
    const nextYear = monthAD === 12 ? yearAD + 1 : yearAD;
    for (let d = 1; d <= remaining; d++) {
      const dayInfo = getDailyCalendarInfoFromAD(nextYear, nextMonth, d);
      days.push({
        ...dayInfo,
        isCurrentMonth: false,
        isSelected: false,
      });
    }
  }

  return {
    systemMode: 'AD',
    year: yearAD,
    month: monthAD,
    monthNameEn: AD_MONTHS_EN[monthAD - 1],
    monthNameNe: AD_MONTHS_NE[monthAD - 1],
    totalDays,
    startWeekday,
    days,
  };
}

// ==========================================
// 8. BILINGUAL CALENDAR SEARCH ENGINE
// ==========================================

export function searchCalendarData(
  query: string,
  filterOptions?: SearchFilterOptions
): SearchResultItem[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  const results: SearchResultItem[] = [];
  const latinNormalized = parseNepaliDigits(cleanQuery);

  // 1. Direct date format check (e.g., "2083-08-06" or "2026-11-22")
  const dateRegex = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/;
  const match = latinNormalized.match(dateRegex);
  if (match) {
    const y = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    const d = parseInt(match[3], 10);

    // Is it B.S. or A.D.?
    if (y >= 1970 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 32) {
      // Treat as BS
      try {
        const info = getDailyCalendarInfo(y, m, d);
        results.push({
          type: 'date',
          title: `B.S. Date: ${info.formattedBS_EN}`,
          nepaliTitle: `वि.सं. मिति: ${info.formattedBS_NE}`,
          dateBS: info.formattedBS_NE,
          dateAD: info.formattedAD_EN,
          isoDate: info.isoDate,
          weekdayEn: info.weekdayEn,
          weekdayNe: info.weekdayNe,
          tithiNameNe: info.tithi.nameNe,
          tithiNameEn: info.tithi.nameEn,
          holidayClassification: info.holidayClassification,
          category: 'Calendar Date',
          targetDateBS: { year: info.yearBS, month: info.monthBS, day: info.dayBS },
          targetDateAD: { year: info.yearAD, month: info.monthAD, day: info.dayAD },
        });
      } catch {
        // Out of range or invalid day
      }
    }

    if (y >= 1913 && y <= 2043 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      // Treat as AD
      try {
        const info = getDailyCalendarInfoFromAD(y, m, d);
        results.push({
          type: 'date',
          title: `A.D. Date: ${info.formattedAD_EN}`,
          nepaliTitle: `ई.सं. मिति: ${info.formattedAD_NE}`,
          dateBS: info.formattedBS_NE,
          dateAD: info.formattedAD_EN,
          isoDate: info.isoDate,
          weekdayEn: info.weekdayEn,
          weekdayNe: info.weekdayNe,
          tithiNameNe: info.tithi.nameNe,
          tithiNameEn: info.tithi.nameEn,
          holidayClassification: info.holidayClassification,
          category: 'Calendar Date',
          targetDateBS: { year: info.yearBS, month: info.monthBS, day: info.dayBS },
          targetDateAD: { year: info.yearAD, month: info.monthAD, day: info.dayAD },
        });
      } catch {
        // Invalid AD date
      }
    }
  }

  // 2. Scan calendar events and tithis for active years (BS 2081, 2082, 2083, 2084)
  const activeYears = [2082, 2083, 2084];
  for (const year of activeYears) {
    for (let month = 1; month <= 12; month++) {
      const daysCount = NepaliDate.of(year, month, 1).monthLength;
      for (let day = 1; day <= daysCount; day++) {
        if (results.length >= 60) break; // Limit search result volume for fast UX

        const info = getDailyCalendarInfo(year, month, day);

        // Apply filters
        if (filterOptions?.holidayOnly && !info.isPublicHoliday) continue;
        if (filterOptions?.tithiType && filterOptions.tithiType !== 'all') {
          const tName = info.tithi.nameNe.toLowerCase();
          if (filterOptions.tithiType === 'ekadashi' && !tName.includes('एकादशी')) continue;
          if (filterOptions.tithiType === 'purnima' && !tName.includes('पूर्णिमा') && !tName.includes('पुर्णिमा')) continue;
          if (filterOptions.tithiType === 'aunsi' && !tName.includes('औंसी') && !tName.includes('अमावस्या')) continue;
        }

        // Match tithi query
        const tithiMatch =
          info.tithi.nameNe.toLowerCase().includes(cleanQuery) ||
          info.tithi.nameEn.toLowerCase().includes(cleanQuery) ||
          info.tithi.pakshaNe.toLowerCase().includes(cleanQuery) ||
          info.tithi.pakshaEn.toLowerCase().includes(cleanQuery);

        if (tithiMatch) {
          results.push({
            type: 'tithi',
            title: `${info.tithi.nameEn} (${info.tithi.pakshaEn})`,
            nepaliTitle: `${info.tithi.nameNe} (${info.tithi.pakshaNe})`,
            dateBS: info.formattedBS_NE,
            dateAD: info.formattedAD_EN,
            isoDate: info.isoDate,
            weekdayEn: info.weekdayEn,
            weekdayNe: info.weekdayNe,
            tithiNameNe: info.tithi.nameNe,
            tithiNameEn: info.tithi.nameEn,
            holidayClassification: info.holidayClassification,
            category: 'Tithi / Panchanga',
            description: `Tithi: ${info.tithi.nameNe} • Sunrise: ${info.solarTimes.sunriseNe}`,
            targetDateBS: { year, month, day },
            targetDateAD: { year: info.yearAD, month: info.monthAD, day: info.dayAD },
          });
          continue;
        }

        // Match events and holidays
        for (const ev of info.events) {
          const eventMatch =
            ev.title.toLowerCase().includes(cleanQuery) ||
            ev.nepaliTitle.toLowerCase().includes(cleanQuery) ||
            ev.description.toLowerCase().includes(cleanQuery) ||
            ev.holidayClassification.toLowerCase().includes(cleanQuery);

          if (eventMatch) {
            results.push({
              type: ev.isPublicHoliday ? 'holiday' : 'event',
              title: ev.title,
              nepaliTitle: ev.nepaliTitle,
              dateBS: info.formattedBS_NE,
              dateAD: info.formattedAD_EN,
              isoDate: info.isoDate,
              weekdayEn: info.weekdayEn,
              weekdayNe: info.weekdayNe,
              tithiNameNe: info.tithi.nameNe,
              tithiNameEn: info.tithi.nameEn,
              holidayClassification: ev.holidayClassification,
              category: ev.category,
              description: ev.description,
              targetDateBS: { year, month, day },
              targetDateAD: { year: info.yearAD, month: info.monthAD, day: info.dayAD },
            });
            break;
          }
        }
      }
    }
  }

  // De-duplicate results by unique ISO date and title
  const seen = new Set<string>();
  return results.filter((item) => {
    const key = `${item.isoDate}-${item.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
