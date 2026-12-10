import React, { useState } from 'react';
import { AppProvider } from './state/AppContext.jsx';
import SetupView from './components/SetupView.jsx';
import CalendarView from './components/CalendarView.jsx';
import PlanView from './components/PlanView.jsx';

const TABS = [
  { id: 'setup', label: 'Setup', View: SetupView },
  { id: 'calendar', label: 'Calendar', View: CalendarView },
  { id: 'plan', label: 'Plan', View: PlanView },
];

export default function App({ today, initial }) {
  const [active, setActive] = useState('setup');
  const { View } = TABS.find((t) => t.id === active);
  return (
    <AppProvider today={today} initial={initial}>
      <header className="app-header">
        <h1>CycleRun</h1>
        <nav aria-label="Main">
          {TABS.map((t) => (
            <button key={t.id} aria-current={t.id === active ? 'page' : undefined} onClick={() => setActive(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main><View /></main>
    </AppProvider>
  );
}
