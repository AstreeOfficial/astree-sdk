import { describe, it, expect, vi } from 'vitest';
import AstreeClient, { createProof, verifyProofOnChain } from '../src';

describe('sdk-js', () => {
  it('instantiates client', () => {
    const c = new AstreeClient({ network: 'devnet' });
    expect(c.cfg.network).toBe('devnet');
  });

  it('createProof returns expected shape', async () => {
    const p = await createProof({});
    expect(p).toHaveProperty('proof');
    expect(p).toHaveProperty('publicSignals');
  });

  it('verifyProofOnChain returns boolean', async () => {
    const ok = await verifyProofOnChain({} as any);
    expect(ok).toBe(true);
  });
});
