# @astree/core

Common utilities, types and helpers for Astree SDK.

Install

```bash
pnpm add @astree/core
```

Usage

```ts
import { bigintToHex, validateConfig } from '@astree/core';

const hex = bigintToHex(123n);
const cfg = validateConfig({ network: 'devnet' });
```

API
- `bigintToHex` - convert bigint to hex string
- `hexToBigint` - convert hex string to bigint
- `validateConfig` - validate Astree config
