import { useState } from 'react';

export function useProof() {
  const [status, setStatus] = useState<'idle'|'generating'|'done'|'error'>('idle');
  async function generate() {
    setStatus('generating');
    // mocked
    await new Promise(r => setTimeout(r, 10));
    setStatus('done');
  }
  return { status, generate };
}
