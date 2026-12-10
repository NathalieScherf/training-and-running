import { planDay, planWeek, runDaysForWeek } from './planner.js';
import { period, running } from '../test/fixtures.js';

describe('runDaysForWeek', () => {
  it.each([[0, []], [1, [0]], [3, [0, 2, 4]], [7, [0, 1, 2, 3, 4, 5, 6]], [9, [0, 1, 2, 3, 4, 5, 6]]])(
    '%i runs → %j', (n, expected) => expect(runDaysForWeek(n)).toEqual(expected)
  );
  it('ignores invalid input', () => {
    expect(runDaysForWeek('abc')).toEqual([]);
  });
});

describe('planDay', () => {
  it('has no session or cycle when data is missing', () => {
    expect(planDay('2026-12-07', null, running)).toEqual({ date: '2026-12-07', cycle: null, session: null });
    expect(planDay('2026-12-07', period, null).session).toBeNull();
  });
  it('schedules a session on a run day (Monday)', () => {
    const d = planDay('2026-12-07', period, running);
    expect(d.cycle.cycleDay).toBe(7);
    expect(d.session).toMatchObject({ type: expect.any(String), title: expect.any(String) });
  });
  it('rests on non-run days (Tuesday)', () => {
    expect(planDay('2026-12-08', period, running).session).toBeNull();
  });
});

describe('planWeek', () => {
  it('returns Mon–Sun with one session per run', () => {
    const week = planWeek('2026-12-10', period, running);
    expect(week.map((d) => d.date)[0]).toBe('2026-12-07');
    expect(week).toHaveLength(7);
    expect(week.filter((d) => d.session)).toHaveLength(running.runsPerWeek);
  });
});
