export type AstreeConfig = {
  network: 'devnet' | 'testnet' | 'mainnet';
  rpcUrl?: string;
  programId?: string;
};

export type HexString = `0x${string}`;
