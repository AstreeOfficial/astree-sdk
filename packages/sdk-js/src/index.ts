import { createProof as createProofRuntime, verifyProof as verifyProofRuntime } from '@astree/zk-runtime';
import { ConnectionPool } from '@astree/solana-client';
import { AstreeConfig } from '@astree/core';

export class AstreeClient {
  cfg: AstreeConfig;
  conn: ConnectionPool | null = null;
  constructor(cfg: AstreeConfig) {
    this.cfg = cfg;
    if (cfg.rpcUrl) this.conn = new ConnectionPool({ url: cfg.rpcUrl });
  }
}

export async function createProof(input: any) {
  return createProofRuntime(input);
}

export async function verifyProofOnChain(proof: any) {
  // mock on-chain verification - returns success
  return true;
}

export async function deployCircuit(artifactPath: string) {
  // mock deployment
  return { tx: '0xdeadbeef', artifact: artifactPath };
}

export default AstreeClient;
