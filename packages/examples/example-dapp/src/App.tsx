import React from 'react';
import AstreeClient from '@astree/sdk-js';

export default function App() {
  const c = new AstreeClient({ network: 'devnet' });
  return <div>Astree Example DApp - network: {c.cfg.network}</div>;
}
