/**
 * PLACEHOLDER training rules — to be replaced with the real phase-based logic.
 * Contract: sessionFor({ phase, runIndex, runsPerWeek, profile }) → session object.
 */
const DEFAULT_BY_PHASE = {
  menstrual: { type: 'easy', title: 'Easy run', description: 'Placeholder: relaxed effort.' },
  follicular: { type: 'speed', title: 'Speed / power', description: 'Placeholder: intervals or hills.' },
  ovulation: { type: 'aerobic', title: 'Aerobic run', description: 'Placeholder: steady aerobic effort.' },
  luteal: { type: 'steady', title: 'Steady run', description: 'Placeholder: moderate steady effort.' },
};

export function sessionFor({ phase }) {
  return { ...DEFAULT_BY_PHASE[phase.id] };
}
