import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { SearchBar } from './components/SearchBar.jsx';

describe('Lesson 1.3: SearchBar Interactions', () => {
  it('submits typed values and clears input accurately', async () => {
    const user = userEvent.setup(); // Crucial step for context tracking!
    const mockSearchFn = vi.fn(); // Create a spy function
    
    render(<SearchBar onSearch={mockSearchFn} />);
    const input = screen.getByRole('textbox', { name: /search items/i });

    // Simulate typing
    await user.type(input, 'React Books');
    expect(input).toHaveValue('React Books');

    // Submit form
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(mockSearchFn).toHaveBeenCalledWith('React Books');

    // Click clear button
    await user.click(screen.getByRole('button', { name: /clear/i }));
    expect(input).toHaveValue('');
  });
});