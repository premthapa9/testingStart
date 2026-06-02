import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoItem } from './components/TodoItem';
import { vi } from 'vitest';

describe('TodoItem Component', () => {
  const mockTodo = { id: 1, text: 'Test Todo', completed: false };
  const mockToggleComplete = vi.fn();
  const mockSaveEdit = vi.fn();
  const mockDeleteTodo = vi.fn();

  beforeEach(() => {
    render(<TodoItem todo={mockTodo} onToggleComplete={mockToggleComplete} onSaveEdit={mockSaveEdit} onDeleteTodo={mockDeleteTodo} />);
  });

  it('renders the todo text', () => {
    const todoText = screen.getByText(mockTodo.text);
    expect(todoText).toBeInTheDocument();
  });

  it('calls onToggleComplete when checkbox is clicked', async () => {
    const checkbox = screen.getByRole('checkbox', { name: /toggle test todo/i });
    await userEvent.click(checkbox);
    expect(mockToggleComplete).toHaveBeenCalledWith(mockTodo.id);
  });

  it('calls onSaveEdit when save button is clicked', async () => {
    const editButton = screen.getByRole('button', { name: /edit/i });
    await userEvent.click(editButton);
    const saveButton = screen.getByRole('button', { name: /save/i });
    await userEvent.click(saveButton);
    expect(mockSaveEdit).toHaveBeenCalledWith(mockTodo.id, mockTodo.text);
  });

  it('calls onDeleteTodo when delete button is clicked', async () => {
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    await userEvent.click(deleteButton);
    expect(mockDeleteTodo).toHaveBeenCalledWith(mockTodo.id);
  });
});