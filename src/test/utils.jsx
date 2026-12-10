import React from 'react';
import { render } from '@testing-library/react';
import { AppProvider } from '../state/AppContext.jsx';

export const TODAY = '2026-12-10';

export function renderWithApp(ui, { initial = { period: null, running: null }, today = TODAY } = {}) {
  return render(<AppProvider today={today} initial={initial}>{ui}</AppProvider>);
}
