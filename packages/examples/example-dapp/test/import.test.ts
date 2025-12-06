import { describe, it, expect } from 'vitest';
import AstreeClient from '@astree/sdk-js';

describe('example-dapp imports', () => {
  it('can import AstreeClient and construct', () => {
    const c = new AstreeClient({ network: 'devnet' });
    expect(c.cfg.network).toBe('devnet');
  });

  it('smoke - true', () => {
    expect(true).toBe(true);
  });
});
