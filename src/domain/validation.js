import { isValidISO } from './dates.js';

const inRange = (v, min, max) => Number.isFinite(Number(v)) && v !== '' && Number(v) >= min && Number(v) <= max;

export function validatePeriod({ lastPeriodStart, cycleLength, periodLength }) {
  const errors = {};
  if (!isValidISO(lastPeriodStart)) errors.lastPeriodStart = 'Enter the first day of your last period.';
  if (!inRange(cycleLength, 21, 45)) errors.cycleLength = 'Cycle length must be between 21 and 45 days.';
  if (!inRange(periodLength, 2, 10)) errors.periodLength = 'Period length must be between 2 and 10 days.';
  return errors;
}

export const EXPERIENCE_LEVELS = ['beginner', 'intermediate', 'advanced'];

export function validateRunning({ experience, runsPerWeek, weeklyKm, longestRunKm }) {
  const errors = {};
  if (!EXPERIENCE_LEVELS.includes(experience)) errors.experience = 'Choose your experience level.';
  if (!inRange(runsPerWeek, 1, 7)) errors.runsPerWeek = 'Runs per week must be between 1 and 7.';
  if (!inRange(weeklyKm, 1, 300)) errors.weeklyKm = 'Weekly distance must be between 1 and 300 km.';
  if (!inRange(longestRunKm, 1, 100)) errors.longestRunKm = 'Longest run must be between 1 and 100 km.';
  return errors;
}
