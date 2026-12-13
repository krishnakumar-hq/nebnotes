/**
 * NEB Notes Nepal Content Studio date converter.
 * Uses the same NepaliDate implementation as shared/utils/calendarEngine.ts.
 * Usage: npx tsx scripts/nebnotes_editor_date.ts AD 2026-12-12
 *        npx tsx scripts/nebnotes_editor_date.ts BS 2083-08-27
 */
import { NepaliDate } from 'nepdate-core';
import { getDailyCalendarInfo, getDailyCalendarInfoFromAD } from '../shared/utils/calendarEngine';

const [system, raw] = process.argv.slice(2);
if (!system || !raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw) || !['AD', 'BS'].includes(system.toUpperCase())) {
  console.error('Usage: nebnotes_editor_date.ts <AD|BS> <YYYY-MM-DD>');
  process.exit(2);
}

const [year, month, day] = raw.split('-').map(Number);
let info;
if (system.toUpperCase() === 'AD') {
  // The shared calendar engine uses NepaliDate.fromGregorian internally.
  info = getDailyCalendarInfoFromAD(year, month, day);
} else {
  // NepaliDate.of validates the entered BS month/day against the actual calendar.
  const bs = NepaliDate.of(year, month, day);
  const gregorian = bs.toGregorian();
  info = getDailyCalendarInfo(year, month, day);
  if (info.yearAD !== gregorian.year || info.monthAD !== gregorian.month || info.dayAD !== gregorian.day) {
    throw new Error('NepDate core and the repository calendar engine returned inconsistent conversions.');
  }
}

const dateAD = new Date(Date.UTC(info.yearAD, info.monthAD - 1, info.dayAD)).toLocaleDateString('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
console.log(JSON.stringify({
  dateBS: info.formattedBS_NE,
  dateAD,
  isoDate: info.isoDate,
  yearBS: info.yearBS,
  monthBS: info.monthBS,
  dayBS: info.dayBS,
  yearAD: info.yearAD,
  monthAD: info.monthAD,
  dayAD: info.dayAD,
}));
