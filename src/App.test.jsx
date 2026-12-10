import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';
import { period, running } from './test/fixtures.js';

describe('App', () => {
  it('starts on Setup with both forms', () => {
    render(<App today="2026-12-10" />);
    expect(screen.getByRole('heading', { name: /your cycle/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /your running/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Setup' })).toHaveAttribute('aria-current', 'page');
  });
  it('switches views', async () => {
    render(<App today="2026-12-10" />);
    await userEvent.click(screen.getByRole('button', { name: 'Calendar' }));
    expect(screen.getByText(/add your cycle and running details/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Plan' }));
    expect(screen.getByText(/add your cycle and running details/i)).toBeInTheDocument();
  });
  it('end-to-end: entering data unlocks the calendar and plan', async () => {
    render(<App today="2026-12-10" />);
    await userEvent.type(screen.getByLabelText(/first day/i), period.lastPeriodStart);
    await userEvent.click(screen.getByRole('button', { name: /save cycle/i }));
    await userEvent.selectOptions(screen.getByLabelText(/experience/i), running.experience);
    await userEvent.type(screen.getByLabelText(/weekly distance/i), String(running.weeklyKm));
    await userEvent.type(screen.getByLabelText(/longest/i), String(running.longestRunKm));
    await userEvent.click(screen.getByRole('button', { name: /save running/i }));

    await userEvent.click(screen.getByRole('button', { name: 'Calendar' }));
    expect(screen.getByTestId('day-2026-12-14')).toHaveClass('phase-ovulation');
    await userEvent.click(screen.getByRole('button', { name: 'Plan' }));
    expect(screen.getAllByRole('article')).toHaveLength(4);
  });
  it('accepts pre-filled state', async () => {
    render(<App today="2026-12-10" initial={{ period, running }} />);
    await userEvent.click(screen.getByRole('button', { name: 'Plan' }));
    expect(screen.getAllByRole('article')).toHaveLength(4);
  });
});
