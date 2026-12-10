import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { todayISO } from '../domain/dates.js';

export const initialState = { period: null, running: null };

export function reducer(state, action) {
  switch (action.type) {
    case 'SET_PERIOD':
      return { ...state, period: action.payload };
    case 'SET_RUNNING':
      return { ...state, running: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext(null);

/** `today` is injectable so views and tests are deterministic. */
export function AppProvider({ children, today, initial = initialState }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ ...state, dispatch, today: today ?? todayISO() }), [state, today]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
