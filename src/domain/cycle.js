import { diffDays } from './dates.js';

export const PHASES = {
  menstrual: { id: 'menstrual', label: 'Menstrual' },
  follicular: { id: 'follicular', label: 'Follicular' },
  ovulation: { id: 'ovulation', label: 'Ovulation' },
  luteal: { id: 'luteal', label: 'Luteal' },
};

/**
 * Phase for a 1-based cycle day. Ovulation is estimated at (cycleLength - 14),
 * with a ±1 day window. Refine these boundaries here later.
 */
export function getPhase(cycleDay, { cycleLength, periodLength }) {
  const ovulationDay = cycleLength - 14;
  if (cycleDay <= periodLength) return PHASES.menstrual;
  if (cycleDay < ovulationDay - 1) return PHASES.follicular;
  if (cycleDay <= ovulationDay + 1) return PHASES.ovulation;
  return PHASES.luteal;
}

/**
 * Cycle info for any date (past or future), projecting repeating cycles from
 * the last known period start. Returns null until period data is complete.
 */
export function getCycleInfo(date, period) {
  if (!period || !period.lastPeriodStart || !period.cycleLength || !period.periodLength) return null;
  const { lastPeriodStart, cycleLength } = period;
  const offset = diffDays(date, lastPeriodStart);
  const cycleDay = ((offset % cycleLength) + cycleLength) % cycleLength + 1;
  return { cycleDay, phase: getPhase(cycleDay, period) };
}
