import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PeriodForm from './PeriodForm.jsx';
import { renderWithApp } from '../test/utils.jsx';
import { period } from '../test/fixtures.js';

describe('PeriodForm', () => {
  it('shows defaults and validation errors for an empty date', async () => {
    renderWithApp(<PeriodForm />);
    expect(screen.getByLabelText(/cycle length/i)).toHaveValue(28);
    await userEvent.click(screen.getByRole('button', { name: /save cycle/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/first day of your last period/i);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
  it('saves valid data and confirms', async () => {
    renderWithApp(<PeriodForm />);
    await userEvent.type(screen.getByLabelText(/first day/i), period.lastPeriodStart);
    await userEvent.click(screen.getByRole('button', { name: /save cycle/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Cycle saved');
  });
  it('clears the confirmation after an edit', async () => {
    renderWithApp(<PeriodForm />, { initial: { period, running: null } });
    await userEvent.click(screen.getByRole('button', { name: /save cycle/i }));
    expect(screen.getByRole('status')).toBeInTheDocument();
    await userEvent.clear(screen.getByLabelText(/period length/i));
    await userEvent.type(screen.getByLabelText(/period length/i), '4');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
  it('flags out-of-range numbers', async () => {
    renderWithApp(<PeriodForm />, { initial: { period, running: null } });
    await userEvent.clear(screen.getByLabelText(/cycle length/i));
    await userEvent.type(screen.getByLabelText(/cycle length/i), '60');
    await userEvent.click(screen.getByRole('button', { name: /save cycle/i }));
    expect(screen.getByLabelText(/cycle length/i)).toBeInvalid();
    expect(screen.getByRole('alert')).toHaveTextContent(/between 21 and 45/);
  });
});
