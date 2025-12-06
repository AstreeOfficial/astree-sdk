import { describe, it, expect } from 'vitest';
import { validateConfig } from '../src/config';

describe('config', () => {
  it('validates default config', () => {
    const cfg = validateConfig({});
    expect(cfg.network).toBe('devnet');
    expect(cfg.rpcUrl).toContain('devnet');
  });
  it('throws on invalid network', () => {
    expect(() => validateConfig({ network: 'invalid' as any })).toThrow();
  });
});
