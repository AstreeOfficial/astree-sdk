import { describe, it, expect } from 'vitest';
import { bigintToHex, hexToBigint } from '../src/bigintHex';

describe('bigintHex', () => {
  it('converts bigint to hex and back', () => {
    const b = 12345678901234567890n;
    const h = bigintToHex(b);
    expect(h.startsWith('0x')).toBeTruthy();
    const b2 = hexToBigint(h);
    expect(b2).toEqual(b);
  });
});
