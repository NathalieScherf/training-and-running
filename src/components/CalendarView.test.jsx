import React from 'react';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CalendarView from './CalendarView.jsx';
import { renderWithApp } from '../test/utils.jsx';
import { period, running } from '../test/fixtures.js';

const initial = { period, running };

describe('CalendarView', () => {
  it('prompts for setup when data is missing', () => {
    renderWithApp(<CalendarView />);
    expect(screen.getByText(/add your cycle and running details/i)).toBeInTheDocument();
  });
  it('shows the current month with cycle day and phase per day', () => {
    renderWithApp(<CalendarView />, { initial });
    expect(screen.getByRole('heading', { name: 'December 2026' })).toBeInTheDocument();
    const cell = screen.getByTestId('day-2026-12-14');
    expect(within(cell).getByText('Day 14')).toBeInTheDocument();
    expect(cell).toHaveClass('phase-ovulation');
  });
  it('shows the training session on run days only', () => {
    renderWithApp(<CalendarView />, { initial });
    expect(within(screen.getByTestId('day-2026-12-07')).getByText(/run|speed/i)).toBeInTheDocument();
    expect(screen.getByTestId('day-2026-12-08').querySelector('.session')).toBeEmptyDOMElement();
  });
  it('marks today', () => {
    renderWithApp(<CalendarView />, { initial });
    expect(screen.getByTestId('day-2026-12-10')).toHaveAttribute('aria-current', 'date');
  });
  it('navigates between months', async () => {
    renderWithApp(<CalendarView />, { initial });
    await userEvent.click(screen.getByRole('button', { name: /next month/i }));
    expect(screen.getByRole('heading', { name: 'January 2027' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /previous month/i }));
    await userEvent.click(screen.getByRole('button', { name: /previous month/i }));
    expect(screen.getByRole('heading', { name: 'November 2026' })).toBeInTheDocument();
  });
});
