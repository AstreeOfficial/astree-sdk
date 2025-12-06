import { AstreeConfig } from './types';

export function validateConfig(cfg: Partial<AstreeConfig>): AstreeConfig {
  const network = cfg.network ?? 'devnet';
  if (!['devnet', 'testnet', 'mainnet'].includes(network)) {
    throw new Error('Invalid network');
  }
  return {
    network: network as AstreeConfig['network'],
    rpcUrl: cfg.rpcUrl ?? (network === 'devnet' ? 'https://api.devnet.solana.com' : undefined),
    programId: cfg.programId ?? undefined,
  };
}
