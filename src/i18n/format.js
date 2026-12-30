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

/**
 * Formats an HH:mm 24-hour time string in the user's locale.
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
  }).format(date);
}
