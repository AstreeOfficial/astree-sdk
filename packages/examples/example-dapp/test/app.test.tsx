import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('example-dapp', () => {
  it('renders App without crashing', () => {
    render(<App />);
    expect(screen.getByText(/Astree Example DApp/)).toBeTruthy();
  });
});
