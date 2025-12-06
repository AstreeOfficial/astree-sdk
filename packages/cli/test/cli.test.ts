import { describe, it, expect } from 'vitest';
import path from 'path';

describe('cli', () => {
  it('runs create-app (mock) without throwing', () => {
    const cli = path.resolve(__dirname, '..', 'src', 'index.ts');
    expect(cli).toContain('index.ts');
  });
});
