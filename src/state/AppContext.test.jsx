import React from 'react';
import { render, screen, renderHook, act } from '@testing-library/react';
import { AppProvider, initialState, reducer, useApp } from './AppContext.jsx';
import { period, running } from '../test/fixtures.js';

describe('reducer', () => {
  it('sets period and running independently', () => {
    const a = reducer(initialState, { type: 'SET_PERIOD', payload: period });
    const b = reducer(a, { type: 'SET_RUNNING', payload: running });
    expect(b).toEqual({ period, running });
  });
  it('ignores unknown actions', () => {
    expect(reducer(initialState, { type: 'NOPE' })).toBe(initialState);
  });
});

describe('AppProvider / useApp', () => {
  it('throws outside a provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useApp())).toThrow(/AppProvider/);
    spy.mockRestore();
  });
  it('exposes state, today and dispatch', () => {
    const wrapper = ({ children }) => <AppProvider today="2026-12-10">{children}</AppProvider>;
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(result.current.today).toBe('2026-12-10');
    act(() => result.current.dispatch({ type: 'SET_PERIOD', payload: period }));
    expect(result.current.period).toEqual(period);
  });
  it('defaults today to the real date', () => {
    const Probe = () => <p>{useApp().today}</p>;
    render(<AppProvider><Probe /></AppProvider>);
    expect(screen.getByText(/^\d{4}-\d{2}-\d{2}$/)).toBeInTheDocument();
  });
});
