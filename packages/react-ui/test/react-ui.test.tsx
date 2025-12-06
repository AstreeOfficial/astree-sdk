import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WalletButton, ProofStatus } from '../src';

describe('react-ui', () => {
  it('renders WalletButton', () => {
    render(<WalletButton />);
    expect(screen.getByTestId('wallet-button')).toBeTruthy();
  });

  it('renders ProofStatus', () => {
    render(<ProofStatus status="idle" />);
    expect(screen.getByTestId('proof-status')).toHaveTextContent('idle');
  });
});
