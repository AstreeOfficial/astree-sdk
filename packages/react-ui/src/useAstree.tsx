import { useState, useEffect } from 'react';
import AstreeClient from '@astree/sdk-js';

export function useAstree() {
  const [client, setClient] = useState<InstanceType<typeof AstreeClient> | null>(null);
  useEffect(() => {
    const c = new AstreeClient({ network: 'devnet' });
    setClient(c as any);
  }, []);
  return client;
}
