import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Automatically clean up the DOM after each individual test run 
// to prevent memory leaks and state bleeding between tests
afterEach(() => {
  cleanup();
});