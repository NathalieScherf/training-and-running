import React from 'react';
import { render, screen } from '@testing-library/react';
import PhaseBadge from './PhaseBadge.jsx';
import { PHASES } from '../domain/cycle.js';

describe('PhaseBadge', () => {
  it('renders label with phase class', () => {
    render(<PhaseBadge phase={PHASES.ovulation} />);
    expect(screen.getByText('Ovulation')).toHaveClass('phase-ovulation');
  });
  it('renders nothing without a phase', () => {
    const { container } = render(<PhaseBadge />);
    expect(container).toBeEmptyDOMElement();
  });
});
