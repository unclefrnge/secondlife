import type { Recording } from '@/app/work/Recordings';

export type CalendarEntry = {
  title: string;
  kind: 'Release' | 'Radio';
  // YYYY-MM for a known month, YYYY-MM-DD for an established day.
  date: string;
  recording?: Recording;
  href?: string;
};

export const juneReading = {
  title: 'The June Draught',
  note: 'With Parker and Adriaan on leave, Sam says he can manage. He can always blow on a page to turn it.'
};

export const calendarDay = (date: Date) => date.toISOString().slice(0, 10);

export function displayDate(value: string, options: Intl.DateTimeFormatOptions) {
  const iso = value.length === 7 ? value + '-01' : value;
  return new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
}
