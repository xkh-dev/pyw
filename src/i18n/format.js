/**
 * Locale-aware date and time formatting using Intl.
 */

function dateKeyToNoonUtc(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

export function getLocale() {
  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language;
  }
  return 'en';
}

export function formatMonthYear(dateKey, locale = getLocale()) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
  }).format(dateKeyToNoonUtc(dateKey));
}

export function formatWeekdayShort(dateKey, locale = getLocale()) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    weekday: 'short',
  }).format(dateKeyToNoonUtc(dateKey));
}

export function formatDayNumber(dateKey, locale = getLocale()) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    day: 'numeric',
  }).format(dateKeyToNoonUtc(dateKey));
}

export function formatShortDate(dateKey, locale = getLocale()) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(dateKeyToNoonUtc(dateKey));
}

export function formatMonthName(dateKey, locale = getLocale()) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    month: 'long',
  }).format(dateKeyToNoonUtc(dateKey));
}

export function formatFullDate(dateKey, locale = getLocale()) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateKeyToNoonUtc(dateKey));
}

/**
 * Formats an HH:mm 24-hour time string.
 *
 * @param {string | null | undefined} timeStr
 * @param {string} [locale]
 * @returns {string}
 */
export function formatTime(timeStr, locale = getLocale()) {
  if (!timeStr) {
    return '';
  }
  const [hours, minutes] = timeStr.split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return timeStr;
  }
  const date = new Date(Date.UTC(2026, 0, 1, hours, minutes, 0));
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

/**
 * Formats a start and optional end HH:mm time in 24-hour format (e.g. 19:30–22:15).
 *
 * @param {string | null | undefined} startTime
 * @param {string | null | undefined} [endTime]
 * @param {string} [locale]
 * @returns {string}
 */
export function formatTimeRange(startTime, endTime, locale = getLocale()) {
  const start = formatTime(startTime, locale);
  if (!start) {
    return '';
  }
  const end = formatTime(endTime, locale);
  if (!end) {
    return start;
  }
  return `${start}–${end}`;
}
