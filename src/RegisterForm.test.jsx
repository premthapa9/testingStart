import React from 'react';
import { render, screen } from '@testing-library/react';
import { RegisterForm } from './components/RegisterForm.jsx';

describe('Lesson 1.2: RegisterForm Queries', () => {
  it('finds all form elements using semantic query priorities', () => {
    render(<RegisterForm />);

    // 1. Target headings via role
    expect(screen.getByRole('heading', { name: /create account/i })).toBeInTheDocument();

    // 2. Target inputs via their connected label names (Excellent for accessibility!)
    expect(screen.getByRole('textbox', { name: /username/i })).toBeInTheDocument();

    // 3. Target the interactive button
    expect(screen.getByRole('button', { name: /submit registration/i })).toBeInTheDocument();
  });
});