import { getCycleInfo, getPhase } from './cycle.js';
import { period } from '../test/fixtures.js';

describe('getPhase (28-day cycle, 5-day period)', () => {
  const p = { cycleLength: 28, periodLength: 5 };
  it.each([
    [1, 'menstrual'], [5, 'menstrual'],
    [6, 'follicular'], [12, 'follicular'],
    [13, 'ovulation'], [14, 'ovulation'], [15, 'ovulation'],
    [16, 'luteal'], [28, 'luteal'],
  ])('day %i is %s', (day, expected) => {
    expect(getPhase(day, p).id).toBe(expected);
  });
  it('shifts ovulation with cycle length', () => {
    expect(getPhase(17, { cycleLength: 32, periodLength: 5 }).id).toBe('ovulation');
  });
});

describe('getCycleInfo', () => {
  it('returns null without complete period data', () => {
    expect(getCycleInfo('2026-12-10', null)).toBeNull();
    expect(getCycleInfo('2026-12-10', { ...period, lastPeriodStart: '' })).toBeNull();
  });
  it('is day 1 on the period start', () => {
    expect(getCycleInfo('2026-12-01', period)).toMatchObject({ cycleDay: 1 });
    expect(getCycleInfo('2026-12-01', period).phase.id).toBe('menstrual');
  });
  it('counts days within the first cycle', () => {
    expect(getCycleInfo('2026-12-14', period).cycleDay).toBe(14);
  });
  it('repeats cycles into the future', () => {
    expect(getCycleInfo('2026-12-29', period).cycleDay).toBe(1);
    expect(getCycleInfo('2027-01-01', period).cycleDay).toBe(4);
  });
  it('projects backwards before the start date', () => {
    expect(getCycleInfo('2026-11-30', period).cycleDay).toBe(28);
    expect(getCycleInfo('2026-11-03', period).cycleDay).toBe(1);
  });
});
