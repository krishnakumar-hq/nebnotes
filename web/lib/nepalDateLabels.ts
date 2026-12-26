import { NepaliDate } from 'nepdate-core';

const BS_MONTHS_NE = ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'] as const;
const WEEKDAYS_NE = ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'] as const;

export interface HomepageDateLabels {
  englishDate: string;
  nepaliDate: string;
}

const toNepaliDigits = (value: number): string =>
  String(value).replace(/\\d/g, (digit) => String.fromCharCode(0x0966 + Number(digit)));

/** Returns a deterministic English + Nepali date pair for Asia/Kathmandu. */
export function getHomepageDateLabels(): HomepageDateLabels {
  const nepaliToday = NepaliDate.today('Asia/Kathmandu');
  const gregorianToday = nepaliToday.toGregorian();
  const englishDate = new Date(
    Date.UTC(gregorianToday.year, gregorianToday.month - 1, gregorianToday.day)
  ).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return {
    englishDate,
    nepaliDate: `${WEEKDAYS_NE[nepaliToday.weekday]}, ${toNepaliDigits(nepaliToday.day)} ${BS_MONTHS_NE[nepaliToday.month - 1]} ${toNepaliDigits(nepaliToday.year)}`,
  };
}
