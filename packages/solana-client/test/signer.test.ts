import { describe, it, expect } from 'vitest';
import { Keypair } from '@solana/web3.js';

describe('signer utilities (mock)', () => {
  it('creates a keypair and has publicKey', () => {
    const kp = Keypair.generate();
    expect(kp.publicKey).toBeTruthy();
  });
});
