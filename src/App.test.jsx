import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App.jsx';

describe('App Component Stack', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders the initial layout with form and list elements', () => {
    render(<App />);
    
    expect(screen.getByRole('heading', { name: /todo master list/i })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /new todo input/i })).toBeInTheDocument();
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });

  it('submits the child form to append a new item into the parent list', async () => {
    // const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole('textbox', { name: /new todo input/i });
    const addButton = screen.getByRole('button', { name: /add/i });

    // Simulate input and submission inside TodoForm
    await userEvent.type(input, 'Learn Component Communication');
    await userEvent.click(addButton);

    // Verify it rendered inside the TodoItem list
    expect(screen.getByText('Learn Component Communication')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('toggles completion status when child item triggers state shift', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Add item first
    await user.type(screen.getByRole('textbox', { name: /new todo input/i }), 'Do Laundry');
    await user.click(screen.getByRole('button', { name: /add/i }));

    const checkbox = screen.getByRole('checkbox', { name: /toggle do laundry/i });
    const textSpan = screen.getByText('Do Laundry');

    expect(checkbox).not.toBeChecked();

    // Toggle complete inside TodoItem
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(textSpan).toHaveStyle('text-decoration: line-through');
  });

  it('allows editing items across the component chain', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /new todo input/i }), 'Read Book');
    await user.click(screen.getByRole('button', { name: /add/i }));

    // Click Edit to reveal editing sub-elements inside TodoItem
    await user.click(screen.getByRole('button', { name: /edit/i }));

    const editInput = screen.getByRole('textbox', { name: /edit todo input/i });
    await user.clear(editInput);
    await user.type(editInput, 'Read Technical Blogs');
    await user.click(screen.getByRole('button', { name: /save/i }));

    expect(screen.getByText('Read Technical Blogs')).toBeInTheDocument();
    expect(screen.queryByText('Read Book')).not.toBeInTheDocument();
  });

  it('removes a child component completely from DOM layout on delete', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /new todo input/i }), 'Delete Me');
    await user.click(screen.getByRole('button', { name: /add/i }));

    expect(screen.getByText('Delete Me')).toBeInTheDocument();

    // Trigger delete action inside TodoItem
    await user.click(screen.getByRole('button', { name: /delete/i }));

    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
  });

  it('preserves component states into localStorage across initial renders', async () => {
    const user = userEvent.setup();
    
    // Seed localStorage manually using plain JavaScript mock objects
    const dummyData = [{ id: '999', text: 'Stored item in JS', completed: false }];
    localStorage.setItem('todos', JSON.stringify(dummyData));

    // Mount parent app to see if it processes localized memory storage
    render(<App />);

    expect(screen.getByText('Stored item in JS')).toBeInTheDocument();

    // Test updating the stored element to ensure syncing stays intact
    await user.type(screen.getByRole('textbox', { name: /new todo input/i }), 'Fresh item');
    await user.click(screen.getByRole('button', { name: /add/i }));

    const parsedMemory = JSON.parse(localStorage.getItem('todos'));
    expect(parsedMemory).toHaveLength(2);
    expect(parsedMemory[1].text).toBe('Fresh item');
  });
});