import React from 'react';
import { render, screen } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { UserViewer } from './components/UserViewer.jsx';

// 1. Initialize MSW server to intercept API calls
const server = setupServer(
  http.get('https://api.example.com/user', () => {
    return HttpResponse.json({ name: 'Alex Smith' });
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('Lesson 2.2: Mocking Network Ingestion', () => {
  it('displays mock response payload from endpoint', async () => {
    render(<UserViewer />);
    
    expect(screen.getByText('Fetching Profile...')).toBeInTheDocument();

    // Wait for mock payload resolution
    const usernameHeading = await screen.findByRole('heading', { name: /welcome, alex smith/i });
    expect(usernameHeading).toBeInTheDocument();
  });

  it('displays error states safely when network fails', async () => {
    // Override the endpoint behavior to mimic a 500 server crash
    server.use(
      http.get('https://api.example.com/user', () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    render(<UserViewer />);
    const errorMessage = await screen.findByText('Error: Network error failed');
    expect(errorMessage).toBeInTheDocument();
  });
});