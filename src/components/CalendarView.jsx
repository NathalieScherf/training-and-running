import React, { useState } from 'react';
import { useApp } from '../state/AppContext.jsx';
import { addMonths, formatMonth, monthGrid, startOfMonth } from '../domain/dates.js';
import { planDay } from '../domain/planner.js';
import MissingData from './MissingData.jsx';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarView() {
  const { period, running, today } = useApp();
  const [month, setMonth] = useState(startOfMonth(today));
  if (!period || !running) return <MissingData />;

  return (
    <section aria-label="Calendar">
      <div className="calendar-nav">
        <button onClick={() => setMonth(addMonths(month, -1))}>Previous month</button>
        <h2>{formatMonth(month)}</h2>
        <button onClick={() => setMonth(addMonths(month, 1))}>Next month</button>
      </div>
      <div className="calendar-grid" role="grid">
        {WEEKDAYS.map((d) => <div key={d} className="weekday" role="columnheader">{d}</div>)}
        {monthGrid(month).flat().map((date) => {
          const { cycle, session } = planDay(date, period, running);
          const outside = date.slice(0, 7) !== month.slice(0, 7);
          const cls = ['day', `phase-${cycle.phase.id}`, outside && 'outside', date === today && 'today']
            .filter(Boolean).join(' ');
          return (
            <div key={date} role="gridcell" className={cls} data-testid={`day-${date}`}
                 aria-current={date === today ? 'date' : undefined}>
              <span className="date-num">{Number(date.slice(8))}</span>
              <span className="cycle-day">Day {cycle.cycleDay}</span>
              <span className="session">{session ? session.title : ''}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
