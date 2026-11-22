/**
 * Bikram Sambat (B.S.) date engine and Gregorian (A.D.) converter for Nepal.
 * Engineered for Nepal Standard Time (UTC+05:45, Asia/Kathmandu).
 */

export interface BSDate {
  year: number;
  month: number; // 1 to 12 (Baishakh = 1, Chaitra = 12)
  day: number;
  monthNameEn: string;
  monthNameNe: string;
  weekdayEn: string;
  weekdayNe: string;
  formattedBS: string;
  formattedAD: string;
}

export const BS_MONTH_NAMES_NE = [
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
];

export const BS_MONTH_NAMES_EN = [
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
];

export const WEEKDAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const WEEKDAYS_NE = [
  'आइतबार',
  'सोमबार',
  'मंगलबार',
  'बुधबार',
  'बिहीबार',
  'शुक्रबार',
  'शनिबार',
];

export const NEPALI_NUMERALS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliNumber(num: number | string): string {
  return String(num)
    .split('')
    .map((char) => {
      const digit = parseInt(char, 10);
      return !isNaN(digit) ? NEPALI_NUMERALS[digit] : char;
    })
    .join('');
}

// Days in each month for Nepal calendar years (2082 to 2084)
export const BS_MONTH_DAYS: Record<number, number[]> = {
  2082: [31, 31, 32, 31, 31, 30, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 30, 30, 29, 29, 30, 30, 30],
  2084: [31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30, 31],
};

// Reference anchor: Baishakh 1, 2083 BS = April 14, 2026 AD (Tuesday, UTC+05:45)
const ANCHOR_BS_YEAR = 2083;
const ANCHOR_BS_MONTH = 1;
const ANCHOR_BS_DAY = 1;
const ANCHOR_AD_DATE = new Date(Date.UTC(2026, 3, 14, 0, 0, 0)); // April is index 3

/**
 * Convert Gregorian A.D. Date into Bikram Sambat Date
 */
export function getBikramSambatDate(adDateInput: Date | string): BSDate {
  const adDate = typeof adDateInput === 'string' ? new Date(adDateInput) : adDateInput;
  
  // Calculate day difference relative to anchor in UTC midnight
  const targetUtc = Date.UTC(adDate.getFullYear(), adDate.getMonth(), adDate.getDate());
  const anchorUtc = ANCHOR_AD_DATE.getTime();
  const diffDays = Math.round((targetUtc - anchorUtc) / (1000 * 60 * 60 * 24));

  let currentYear = ANCHOR_BS_YEAR;
  let currentMonth = ANCHOR_BS_MONTH;
  let currentDay = ANCHOR_BS_DAY;

  if (diffDays >= 0) {
    let remaining = diffDays;
    while (remaining > 0) {
      const daysInCurrentMonth = BS_MONTH_DAYS[currentYear]?.[currentMonth - 1] || 30;
      const daysLeftInMonth = daysInCurrentMonth - currentDay;

      if (remaining <= daysLeftInMonth) {
        currentDay += remaining;
        remaining = 0;
      } else {
        remaining -= (daysLeftInMonth + 1);
        currentDay = 1;
        currentMonth += 1;
        if (currentMonth > 12) {
          currentMonth = 1;
          currentYear += 1;
        }
      }
    }
  } else {
    let remaining = Math.abs(diffDays);
    while (remaining > 0) {
      if (currentDay > remaining) {
        currentDay -= remaining;
        remaining = 0;
      } else {
        remaining -= currentDay;
        currentMonth -= 1;
        if (currentMonth < 1) {
          currentMonth = 12;
          currentYear -= 1;
        }
        currentDay = BS_MONTH_DAYS[currentYear]?.[currentMonth - 1] || 30;
      }
    }
  }

  const weekdayIdx = adDate.getDay();
  const monthNameEn = BS_MONTH_NAMES_EN[currentMonth - 1] || '';
  const monthNameNe = BS_MONTH_NAMES_NE[currentMonth - 1] || '';
  const weekdayEn = WEEKDAYS_EN[weekdayIdx];
  const weekdayNe = WEEKDAYS_NE[weekdayIdx];

  const formattedBS = `${toNepaliNumber(currentYear)} ${monthNameNe} ${toNepaliNumber(currentDay)}, ${weekdayNe}`;
  const formattedAD = `${adDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}, ${weekdayEn}`;

  return {
    year: currentYear,
    month: currentMonth,
    day: currentDay,
    monthNameEn,
    monthNameNe,
    weekdayEn,
    weekdayNe,
    formattedBS,
    formattedAD,
  };
}

/**
 * Get current date in Nepal (Asia/Kathmandu timezone, UTC+05:45)
 */
export function getCurrentNepalDate(): BSDate {
  // Current local time
  const now = new Date();
  // Adjust to Asia/Kathmandu
  const kathmanduOffset = 5.75 * 60; // in minutes
  const localOffset = -now.getTimezoneOffset(); // in minutes
  const diffMinutes = kathmanduOffset - localOffset;
  const nepalNow = new Date(now.getTime() + diffMinutes * 60 * 1000);
  return getBikramSambatDate(nepalNow);
}
