import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RunningForm from './RunningForm.jsx';
import { renderWithApp } from '../test/utils.jsx';
import { running } from '../test/fixtures.js';

describe('RunningForm', () => {
  it('shows errors for an empty form', async () => {
    renderWithApp(<RunningForm />);
    await userEvent.click(screen.getByRole('button', { name: /save running/i }));
    expect(screen.getAllByRole('alert')).toHaveLength(3); // experience, weekly km, longest run
  });
  it('saves valid data', async () => {
    renderWithApp(<RunningForm />);
    await userEvent.selectOptions(screen.getByLabelText(/experience/i), 'beginner');
    await userEvent.type(screen.getByLabelText(/weekly distance/i), '20');
    await userEvent.type(screen.getByLabelText(/longest/i), '8');
    await userEvent.click(screen.getByRole('button', { name: /save running/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Running saved');
  });
  it('prefills from saved state and hides stale confirmation on edit', async () => {
    renderWithApp(<RunningForm />, { initial: { period: null, running } });
    expect(screen.getByLabelText(/experience/i)).toHaveValue('intermediate');
    await userEvent.click(screen.getByRole('button', { name: /save running/i }));
    await userEvent.type(screen.getByLabelText(/longest/i), '1');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
