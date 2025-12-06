# Astree SDK (astree-sdk)
![Astree Banner](public/banner-astree.jpg)
Astree SDK is a monorepo that provides developer tooling, libraries, and examples to build
privacy-preserving, high-performance decentralized applications (dApps) on Solana using
zero-knowledge proofs (ZK). The repository is organized as pnpm workspaces and is written
in TypeScript with strict typing.

Key Features
- Modular TypeScript packages for core utilities, Solana integration, ZK circuits, proof runtime, SDK APIs, React UI, and CLI tooling.
- Example dApp (Vite + React) demonstrating SDK usage.
- Mocked artifacts and test harnesses so CI and tests run without native binaries (Circom/snarkjs).
- Vitest test suites for each package.
- GitHub Actions CI workflow to run install → build → test → lint.

Minimal Requirements
- Node.js LTS (18.x recommended)
- Corepack + pnpm (Corepack is used to enable pnpm)
- Git (to clone the repo)

Repository-level Scripts
Run these commands from the repository root.

- `pnpm install` — install dependencies for all workspace packages.
- `pnpm bootstrap` — runs workspace install and then builds packages.
- `pnpm build` — builds all packages (runs each package `build` script).
- `pnpm test` — runs all package tests with Vitest.
- `pnpm lint` — runs ESLint across packages.
- `pnpm clean` — cleans build artifacts across packages.

Quickstart

1. Install Node.js (18.x+) and enable Corepack (recommended):

```powershell
corepack enable
corepack prepare pnpm@latest --activate
```

2. Install dependencies and bootstrap workspace:

```powershell
pnpm install
pnpm bootstrap
```

3. Build and test:

```powershell
pnpm build
pnpm test
```

4. Run the example dApp locally (from repository root):

```powershell
pnpm --filter example-dapp dev
```

Monorepo Structure

```
astree-sdk/
├─ .github/workflows/ci.yml
├─ packages/
│  ├─ core/             # Common utilities, types, helpers
│  ├─ solana-client/    # Lightweight wrapper around @solana/web3.js
│  ├─ zk-circuits/      # Example circuits and dummy artifacts
│  ├─ zk-runtime/       # Proof generation & verification wrappers (mocked)
│  ├─ sdk-js/           # Main SDK exports: AstreeClient and helpers
│  ├─ react-ui/         # React hooks and UI components
	│  ├─ cli/              # Command-line utilities
	│  └─ examples/
	│     └─ example-dapp/  # Vite + React example dApp
├─ contracts/           # Optional anchor templates
├─ scripts/             # Utility scripts
├─ tsconfig.base.json
├─ pnpm-workspace.yaml
├─ package.json
└─ README.md
```

Package Summaries
- `@astree/core` — common types, config validation, bigint/hex helpers.
- `@astree/solana-client` — connection pool, retry helpers, small wrappers for `@solana/web3.js`.
- `@astree/zk-circuits` — stores example circuit artifacts (`.wasm`, `.zkey`) and listing utilities. Includes dummy artifacts so CI does not require Circom.
- `@astree/zk-runtime` — proof creation and verification wrappers (mocked for tests and CI).
- `@astree/sdk-js` — high-level client `AstreeClient` and convenience functions: `createProof`, `verifyProofOnChain`, `deployCircuit`.
- `@astree/react-ui` — React hooks (`useAstree`, `useProof`) and presentational components (`WalletButton`, `ProofStatus`).
- `@astree/cli` — CLI tool (yargs) for common developer tasks (`astree create-app`, `astree build-circuit`, `astree deploy`).
- `example-dapp` — a minimal Vite + React application demonstrating how to import and use the SDK.

Testing Strategy
- All tests use Vitest and are written to avoid external network or native binary requirements. Solana RPC calls and snarkjs/circom are mocked.
- Each package contains at least three unit tests that validate critical behaviours or smoke-test the API surface.

CI
- GitHub Actions workflow at `.github/workflows/ci.yml` runs on Node LTS and executes:
	- `pnpm install`
	- `pnpm build`
	- `pnpm test`
	- `pnpm lint`

Notes for Contributors
- Keep packages focused and small. Use workspace-local dependencies via `workspace:` spec when referencing sibling packages.
- Tests should remain fast and deterministic; prefer mocks in CI for external services.

Further Documentation
- See `docs/getting-started.md` for a step-by-step guide and examples.

License
- MIT
