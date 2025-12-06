import { describe, it, expect } from 'vitest';
import { listArtifacts } from '../src';
import path from 'path';

describe('artifacts', () => {
  it('finds dummy artifacts', () => {
    const root = path.resolve(__dirname, '..', 'artifacts');
    const list = listArtifacts(root);
    expect(list).toContain('dummy.wasm');
    expect(list).toContain('dummy.zkey');
  });
});
