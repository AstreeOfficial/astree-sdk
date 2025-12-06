import { describe, it, expect, vi } from 'vitest';
import * as web3 from '@solana/web3.js';
import { ConnectionPool } from '../src';

describe('ConnectionPool', () => {
  it('constructs and calls getSlot (mocked)', async () => {
    const mockConn = { getSlot: vi.fn().mockResolvedValue(123) } as any;
    vi.spyOn(web3, 'Connection').mockImplementation(((url: string) => mockConn) as any);
    const pool = new ConnectionPool({ url: 'https://example.com' });
    const slot = await pool.getSlot();
    expect(slot).toBe(123);
  });
});
