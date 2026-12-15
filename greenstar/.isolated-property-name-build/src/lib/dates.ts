export const MONTHS = [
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

export const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

export const pad = (n: number): string => String(n).padStart(2, '0');

/** Date -> "YYYY-MM-DD" (local time). */
export const toKey = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** "YYYY-MM-DD" -> local Date at midnight. */
export const fromKey = (key: string): Date => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const todayKey = (): string => toKey(new Date());

export const addDaysKey = (key: string, days: number): string => {
  const d = fromKey(key);
  d.setDate(d.getDate() + days);
  return toKey(d);
};

export const fmtShort = (key: string): string => {
  const d = fromKey(key);
  return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`;
};

export const fmtLong = (key: string): string => {
  const d = fromKey(key);
  return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
};

export const nightsBetween = (from: string, to: string): number =>
  Math.max(0, Math.round((fromKey(to).getTime() - fromKey(from).getTime()) / 86_400_000));

export const daysInMonth = (year: number, month: number): number => new Date(year, month + 1, 0).getDate();

/** Number of blank cells before the 1st when the week starts on Monday. */
export const mondayOffset = (year: number, month: number): number => (new Date(year, month, 1).getDay() + 6) % 7;
