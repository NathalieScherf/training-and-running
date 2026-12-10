// All dates are ISO strings (YYYY-MM-DD) handled in UTC, so DST never shifts a day.
const DAY_MS = 86400000;

export const toISO = (d) => d.toISOString().slice(0, 10);
export const parseISO = (iso) => new Date(`${iso}T00:00:00Z`);
export const todayISO = () => {
  const n = new Date();
  return toISO(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())));
};

export const isValidISO = (s) =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && toISO(parseISO(s)) === s;

export function addDays(iso, n) {
  const d = parseISO(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return toISO(d);
}

export const diffDays = (a, b) => Math.round((parseISO(a) - parseISO(b)) / DAY_MS);

/** Monday of the week containing `iso`. */
export function startOfWeek(iso) {
  const weekday = (parseISO(iso).getUTCDay() + 6) % 7; // Mon=0 … Sun=6
  return addDays(iso, -weekday);
}

export function startOfMonth(iso) {
  return `${iso.slice(0, 7)}-01`;
}

export function addMonths(iso, n) {
  const d = parseISO(iso);
  return toISO(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1)));
}

/** Weeks (Mon–Sun) covering the month of `iso`, padded with neighbouring days. */
export function monthGrid(iso) {
  const first = startOfMonth(iso);
  const nextFirst = addMonths(first, 1);
  const weeks = [];
  let cursor = startOfWeek(first);
  while (cursor < nextFirst) {
    weeks.push(Array.from({ length: 7 }, (_, i) => addDays(cursor, i)));
    cursor = addDays(cursor, 7);
  }
  return weeks;
}

export const formatMonth = (iso) =>
  new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(parseISO(iso));

export const formatDay = (iso) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(parseISO(iso));
