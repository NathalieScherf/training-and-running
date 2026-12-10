import { sessionFor } from './rules.js';
import { PHASES } from './cycle.js';

describe('sessionFor (placeholder rules)', () => {
  it.each(Object.values(PHASES))('returns a session for the $id phase', (phase) => {
    const s = sessionFor({ phase });
    expect(s).toMatchObject({ type: expect.any(String), title: expect.any(String), description: expect.any(String) });
  });
  it('returns a fresh object each time', () => {
    const phase = PHASES.luteal;
    expect(sessionFor({ phase })).not.toBe(sessionFor({ phase }));
  });
});
