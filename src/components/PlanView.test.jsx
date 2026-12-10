import React from 'react';
import { screen, within } from '@testing-library/react';
import PlanView, { WEEKS_SHOWN } from './PlanView.jsx';
import { renderWithApp } from '../test/utils.jsx';
import { period, running } from '../test/fixtures.js';

const initial = { period, running };

describe('PlanView', () => {
  it('prompts for setup when data is missing', () => {
    renderWithApp(<PlanView />);
    expect(screen.getByText(/add your cycle and running details/i)).toBeInTheDocument();
  });
  it('lists the configured number of weeks starting this week', () => {
    renderWithApp(<PlanView />, { initial });
    const weeks = screen.getAllByRole('article');
    expect(weeks).toHaveLength(WEEKS_SHOWN);
    expect(weeks[0]).toHaveAccessibleName(/week of mon.*7 dec/i);
  });
  it('shows 7 days, rest days, and sessions per week', () => {
    renderWithApp(<PlanView />, { initial });
    const week = screen.getAllByRole('article')[0];
    const items = within(week).getAllByRole('listitem');
    expect(items).toHaveLength(7);
    expect(items.filter((li) => li.textContent.includes('Rest'))).toHaveLength(7 - running.runsPerWeek);
  });
  it('shows phase indicators for the week', () => {
    renderWithApp(<PlanView />, { initial });
    const week = screen.getAllByRole('article')[0]; // cycle days 7–13 → follicular then ovulation
    const header = within(week).getByRole('banner');
    expect(within(header).getByText('Follicular')).toBeInTheDocument();
    expect(within(header).getByText('Ovulation')).toBeInTheDocument();
  });
});
