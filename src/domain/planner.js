import { addDays, parseISO, startOfWeek } from './dates.js';
import { getCycleInfo } from './cycle.js';
import { sessionFor } from './rules.js';

/** Weekday indexes (Mon=0) that are run days: spread evenly through the week. */
export function runDaysForWeek(runsPerWeek) {
  const n = Math.min(Math.max(Number(runsPerWeek) || 0, 0), 7);
  return Array.from({ length: n }, (_, i) => Math.floor((i * 7) / n));
}

const weekdayIndex = (iso) => (parseISO(iso).getUTCDay() + 6) % 7;

/** Plan for one day: { date, cycle, session|null }. Session is null on rest days or missing data. */
export function planDay(date, period, running) {
  const cycle = getCycleInfo(date, period);
  if (!cycle || !running) return { date, cycle, session: null };
  const runDays = runDaysForWeek(running.runsPerWeek);
  const runIndex = runDays.indexOf(weekdayIndex(date));
  if (runIndex === -1) return { date, cycle, session: null };
  const session = sessionFor({ phase: cycle.phase, runIndex, runsPerWeek: runDays.length, profile: running });
  return { date, cycle, session };
}

/** Seven planned days (Mon–Sun) for the week containing `date`. */
export function planWeek(date, period, running) {
  const start = startOfWeek(date);
  return Array.from({ length: 7 }, (_, i) => planDay(addDays(start, i), period, running));
}
