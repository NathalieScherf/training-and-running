import { addDays, addMonths, diffDays, formatDay, formatMonth, isValidISO, monthGrid, startOfMonth, startOfWeek, todayISO } from './dates.js';

describe('dates', () => {
  it('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });
  it('computes day differences', () => {
    expect(diffDays('2026-12-10', '2026-12-01')).toBe(9);
    expect(diffDays('2026-12-01', '2026-12-10')).toBe(-9);
  });
  it('finds the Monday of a week', () => {
    expect(startOfWeek('2026-12-10')).toBe('2026-12-07'); // Thursday
    expect(startOfWeek('2026-12-13')).toBe('2026-12-07'); // Sunday
    expect(startOfWeek('2026-12-07')).toBe('2026-12-07'); // Monday
  });
  it('handles months', () => {
    expect(startOfMonth('2026-12-10')).toBe('2026-12-01');
    expect(addMonths('2026-12-10', 1)).toBe('2027-01-01');
    expect(addMonths('2026-01-31', -1)).toBe('2025-12-01');
  });
  it('builds a Monday-first month grid of full weeks', () => {
    const grid = monthGrid('2026-12-10');
    expect(grid.every((w) => w.length === 7)).toBe(true);
    expect(grid[0][0]).toBe('2026-11-30');
    expect(grid.flat()).toContain('2026-12-31');
    expect(grid.at(-1).at(-1)).toBe('2027-01-03');
  });
  it('validates ISO strings', () => {
    expect(isValidISO('2026-12-10')).toBe(true);
    expect(isValidISO('2026-02-30')).toBe(false);
    expect(isValidISO('')).toBe(false);
    expect(isValidISO(undefined)).toBe(false);
  });
  it('formats', () => {
    expect(formatMonth('2026-12-10')).toBe('December 2026');
    expect(formatDay('2026-12-10')).toMatch(/Thu.*10.*Dec/);
  });
  it('returns today as ISO', () => {
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
