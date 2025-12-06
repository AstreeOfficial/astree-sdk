# Getting Started with Astree

This guide walks you through installing the Astree monorepo, building the packages, and running the example dApp.

Prerequisites

- Node.js 18.x (LTS) or later
- Corepack + pnpm

Install and bootstrap

```powershell
corepack enable
corepack prepare pnpm@latest --activate
pnpm install
pnpm bootstrap
```

Initialize an Astree client in your code

```ts
import AstreeClient from '@astree/sdk-js';
const client = new AstreeClient({ network: 'devnet' });
```

Generate a (mock) proof using the runtime

```ts
import { createProof } from '@astree/zk-runtime';
const proof = await createProof({});
```

Verify a (mock) proof on chain via the SDK

```ts
import { verifyProofOnChain } from '@astree/sdk-js';
const ok = await verifyProofOnChain(proof);
```

Replace dummy circuits with real ones

1. Replace files in `packages/zk-circuits/artifacts/` with actual `.wasm` and `.zkey` artifacts produced by your circuit build.
2. Update any build scripts in `packages/zk-circuits` to run your Circom/halo2 build pipeline.
3. Update `packages/zk-runtime` to call the real proof generation library (snarkjs or other) if desired.

Running the example dApp

```powershell
pnpm --filter example-dapp dev
```

Running tests

```powershell
pnpm test
```

Notes

- The monorepo ships dummy artifacts and mocked implementations so that tests and CI run reliably without native tools.
- If you add real Circom artifacts, make sure the test suite uses conditional mocks or is updated to avoid requiring the native binaries in CI.
