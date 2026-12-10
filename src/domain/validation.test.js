import { validatePeriod, validateRunning } from './validation.js';
import { period, running } from '../test/fixtures.js';

describe('validatePeriod', () => {
  it('accepts valid data', () => expect(validatePeriod(period)).toEqual({}));
  it('flags every bad field', () => {
    const e = validatePeriod({ lastPeriodStart: '', cycleLength: 10, periodLength: 20 });
    expect(Object.keys(e).sort()).toEqual(['cycleLength', 'lastPeriodStart', 'periodLength']);
  });
  it('rejects empty numbers', () => {
    expect(validatePeriod({ ...period, cycleLength: '' }).cycleLength).toBeDefined();
  });
});

describe('validateRunning', () => {
  it('accepts valid data', () => expect(validateRunning(running)).toEqual({}));
  it('flags every bad field', () => {
    const e = validateRunning({ experience: '', runsPerWeek: 0, weeklyKm: '', longestRunKm: 500 });
    expect(Object.keys(e).sort()).toEqual(['experience', 'longestRunKm', 'runsPerWeek', 'weeklyKm']);
  });
});
