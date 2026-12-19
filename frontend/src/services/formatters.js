export const WORK_MODES = ['Remote', 'On-site', 'Hybrid'];

export const APPLICATION_STATUSES = [
  'Applied',
  'Interview Scheduled',
  'Selected',
  'Rejected',
];

/**
 * Formats an ISO date string into a readable short date (e.g. "19 Dec 2026").
 * Uses UTC components so date-only strings don't shift across timezones.
 */
export function formatDisplayDate(dateValue) {
  if (!dateValue) return '—';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '—';

  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Converts an ISO date string to YYYY-MM-DD for HTML <input type="date">.
 */
export function toDateInputValue(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

/**
 * Returns today's date in YYYY-MM-DD format.
 */
export function getTodayInputValue() {
  return new Date().toISOString().slice(0, 10);
}
