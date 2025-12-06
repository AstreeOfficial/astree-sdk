import { describe, it, expect } from 'vitest';
import { createProof, verifyProof, loadMetadata } from '../src';

describe('zk-runtime', () => {
  it('generates a mock proof', async () => {
    const p = await createProof({});
    expect(p).toHaveProperty('proof');
    expect(p).toHaveProperty('publicSignals');
  });

  it('verifies a mock proof', async () => {
    const p = await createProof({});
    const ok = await verifyProof(p);
    expect(ok).toBe(true);
  });

  it('loads metadata', () => {
    const m = loadMetadata('path/to/artifact');
    expect(m.name).toBe('dummy');
  });
});
