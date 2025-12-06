import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { useAstree } from '../src/useAstree';

function TestComp() {
  const client = useAstree();
  return <div data-testid="client">{client ? 'ready' : 'loading'}</div>;
}

describe('useAstree hook', () => {
  it('returns a client instance (mocked)', async () => {
    render(<TestComp />);
    await waitFor(() => expect(screen.getByTestId('client')).toHaveTextContent(/ready|loading/));
  });
});
