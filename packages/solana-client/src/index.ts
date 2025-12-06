import { Connection, Commitment, PublicKey, Transaction, Keypair } from '@solana/web3.js';

export type RpcOptions = {
  url: string;
  commitment?: Commitment;
};

export class ConnectionPool {
  private conn: Connection;
  constructor(opts: RpcOptions) {
    this.conn = new Connection(opts.url, opts.commitment ?? 'confirmed');
  }

  async getSlot() {
    return this.conn.getSlot();
  }

  async sendTransaction(tx: Transaction, signer: Keypair) {
    // in real life we'd handle sendRaw/confirm with retries
    return this.conn.sendTransaction(tx, [signer]);
  }
}

export function publicKeyFromString(s: string) {
  return new PublicKey(s);
}
