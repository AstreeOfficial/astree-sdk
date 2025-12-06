import { describe, it, expect } from 'vitest';

describe('logger', () => {
  it('simple logger placeholder', () => {
    const log = (msg: string) => `LOG: ${msg}`;
    expect(log('hello')).toBe('LOG: hello');
  });
});
