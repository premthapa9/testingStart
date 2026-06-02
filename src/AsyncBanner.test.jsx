import React from 'react';
import { render, screen } from '@testing-library/react';
import { AsyncBanner } from './components/AsyncBanner.jsx';

describe('Lesson 2.1: Async Queries', () => {
  it('waits for text updates using findBy queries', async () => {
    render(<AsyncBanner />);

    // Confirms immediate initial layout state
    expect(screen.getByText('Loading status...')).toBeInTheDocument();

    // Use findBy to asynchronously poll the DOM until it matches (defaults to 1000ms max timeout)
    const activeStatus = await screen.findByRole('heading', { name: 'System Operational' });
    expect(activeStatus).toBeInTheDocument();
  });
});