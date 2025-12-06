export function bigintToHex(b: bigint): string {
  return '0x' + b.toString(16);
}

export function hexToBigint(hex: string): bigint {
  if (hex.startsWith('0x')) hex = hex.slice(2);
  return BigInt('0x' + hex);
}
