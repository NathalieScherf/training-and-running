import React from 'react';
import { useApp } from '../state/AppContext.jsx';
import { addDays, formatDay, startOfWeek } from '../domain/dates.js';
import { planWeek } from '../domain/planner.js';
import PhaseBadge from './PhaseBadge.jsx';
import MissingData from './MissingData.jsx';

export const WEEKS_SHOWN = 4;

export default function PlanView() {
  const { period, running, today } = useApp();
  if (!period || !running) return <MissingData />;

  const firstWeek = startOfWeek(today);
  const weeks = Array.from({ length: WEEKS_SHOWN }, (_, i) => addDays(firstWeek, i * 7));

  return (
    <section aria-label="Training plan">
      <h2>Training plan</h2>
      {weeks.map((weekStart) => {
        const days = planWeek(weekStart, period, running);
        const phases = days.reduce((acc, d) => (acc.at(-1)?.id === d.cycle.phase.id ? acc : [...acc, d.cycle.phase]), []);
        return (
          <article key={weekStart} className="week" aria-label={`Week of ${formatDay(weekStart)}`}>
            <header>
              <h3>Week of {formatDay(weekStart)}</h3>
              <div className="week-phases">{phases.map((p) => <PhaseBadge key={p.id} phase={p} />)}</div>
            </header>
            <ul>
              {days.map(({ date, cycle, session }) => (
                <li key={date} className={`plan-day phase-${cycle.phase.id}`}>
                  <span className="plan-date">{formatDay(date)}</span>
                  <PhaseBadge phase={cycle.phase} />
                  <span className="plan-session">{session ? session.title : 'Rest'}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}
