import React from 'react';

export function ProofStatus({ status }: { status: string }) {
  return <div data-testid="proof-status">Status: {status}</div>;
}
