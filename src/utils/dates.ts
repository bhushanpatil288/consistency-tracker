import { format, differenceInDays, eachDayOfInterval, parseISO, isToday, startOfDay } from 'date-fns';

/**
 * Get a consistent date key string for daily log entries.
 */
export function getDateKey(date: Date = new Date()): string {
  return format(startOfDay(date), 'yyyy-MM-dd');
}

/**
 * Get the number of days between two dates.
 */
export function getDaysBetween(start: string, end: string): number {
  return differenceInDays(parseISO(end), parseISO(start));
}

/**
 * Get all date keys between start and end (inclusive).
 */
export function getDateRange(start: string, end: string): string[] {
  const startDate = parseISO(start);
  const endDate = parseISO(end);
  if (endDate < startDate) return [];
  return eachDayOfInterval({ start: startDate, end: endDate }).map(d => format(d, 'yyyy-MM-dd'));
}

/**
 * Check if a date key represents today.
 */
export function isDateToday(dateKey: string): boolean {
  return isToday(parseISO(dateKey));
}

/**
 * Format a date key for display.
 */
export function formatDateDisplay(dateKey: string): string {
  return format(parseISO(dateKey), 'MMM d, yyyy');
}

/**
 * Get days elapsed since a given start date.
 */
export function getDaysElapsed(startDate: string): number {
  return differenceInDays(new Date(), parseISO(startDate));
}

/**
 * Get a human-readable relative day label.
 */
export function getDayLabel(dateKey: string): string {
  const date = parseISO(dateKey);
  if (isToday(date)) return 'Today';
  const diff = differenceInDays(new Date(), date);
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff} days ago`;
  return format(date, 'MMM d');
}
