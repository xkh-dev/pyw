/**
 * Shared item lifecycle rules (plain JS, no dependencies).
 *
 * State is never stored; it is derived from the item's date and the board's
 * reference timezone:
 * - idea: no date
 * - plan: has a date, up to the end of that day in the board's timezone
 * - memory: from 00:00 the next day in the board's timezone
 */

export const ITEM_STATE = Object.freeze({
  IDEA: 'idea',
  PLAN: 'plan',
  MEMORY: 'memory',
});

/**
 * Returns today's calendar date string (YYYY-MM-DD) in the given IANA timezone.
 *
 * @param {string} timeZone
 * @param {Date} [now]
 * @returns {string}
 */
export function getDateKeyInTimeZone(timeZone, now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(now);
  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Derives an item's state from its date string (YYYY-MM-DD) and its board's
 * reference timezone.
 *
 * @param {{ date?: string | null }} item
 * @param {string} boardTimeZone
 * @param {Date} [now]
 * @returns {'idea' | 'plan' | 'memory'}
 */
export function deriveItemState(item, boardTimeZone, now = new Date()) {
  if (!item || !item.date) {
    return ITEM_STATE.IDEA;
  }
  const todayKey = getDateKeyInTimeZone(boardTimeZone, now);
  return item.date < todayKey ? ITEM_STATE.MEMORY : ITEM_STATE.PLAN;
}

/**
 * Adds a number of calendar days to a YYYY-MM-DD key without timezone drift.
 *
 * @param {string} dateKey
 * @param {number} days
 * @returns {string}
 */
export function shiftDateKey(dateKey, days) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days));
  const year = utc.getUTCFullYear();
  const month = String(utc.getUTCMonth() + 1).padStart(2, '0');
  const day = String(utc.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns the Monday-first week containing the given YYYY-MM-DD key.
 *
 * @param {string} dateKey
 * @returns {string[]}
 */
export function getWeekDateKeys(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  const weekday = utc.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const offsetToMonday = weekday === 0 ? -6 : 1 - weekday;
  const monday = shiftDateKey(dateKey, offsetToMonday);
  return Array.from({ length: 7 }, (_, i) => shiftDateKey(monday, i));
}

/**
 * Returns a fixed 42-cell (6-row) Monday-first calendar grid covering the
 * month of the given YYYY-MM-DD key so month changes never shift height.
 *
 * @param {string} dateKey
 * @returns {string[]}
 */
export function getMonthGridDateKeys(dateKey) {
  const [y, m] = dateKey.split('-').map(Number);
  const firstOfMonth = `${y}-${String(m).padStart(2, '0')}-01`;
  const firstUtc = new Date(Date.UTC(y, m - 1, 1));
  const firstWeekday = firstUtc.getUTCDay();
  const leadingDays = firstWeekday === 0 ? 6 : firstWeekday - 1;
  const startKey = shiftDateKey(firstOfMonth, -leadingDays);
  return Array.from({ length: 42 }, (_, i) => shiftDateKey(startKey, i));
}

/**
 * Returns all YYYY-MM-DD keys belonging to the month of the given dateKey.
 *
 * @param {string} dateKey
 * @returns {string[]}
 */
export function getMonthDateKeys(dateKey) {
  const [y, m] = dateKey.split('-').map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const monthPrefix = `${y}-${String(m).padStart(2, '0')}`;
  return Array.from(
    { length: daysInMonth },
    (_, i) => `${monthPrefix}-${String(i + 1).padStart(2, '0')}`
  );
}

/**
 * Shifts a YYYY-MM-DD key by a number of calendar months, clamping the day
 * to the target month's length (e.g. Jan 31 + 1 month -> Feb 28).
 *
 * @param {string} dateKey
 * @param {number} monthDelta
 * @returns {string}
 */
export function shiftMonthDateKey(dateKey, monthDelta) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const target = new Date(Date.UTC(y, m - 1 + monthDelta, 1));
  const targetYear = target.getUTCFullYear();
  const targetMonth = target.getUTCMonth();
  const maxDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(d, maxDay);
  return `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`;
}
