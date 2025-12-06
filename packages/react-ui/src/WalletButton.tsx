import React from 'react';

export function WalletButton({ onClick }: { onClick?: () => void }) {
  return (
    // simple button that would connect wallet in real app
    <button onClick={onClick} data-testid="wallet-button">Connect Wallet</button>
  );
}
