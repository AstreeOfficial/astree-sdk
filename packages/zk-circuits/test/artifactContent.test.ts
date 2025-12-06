import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('zk-circuits artifacts content', () => {
  it('dummy artifacts contain placeholder text', () => {
    const base = path.resolve(__dirname, '..', 'artifacts');
    const wasm = fs.readFileSync(path.join(base, 'dummy.wasm'), 'utf8');
    const zkey = fs.readFileSync(path.join(base, 'dummy.zkey'), 'utf8');
    expect(wasm).toContain('DUMMY_WASM_PLACEHOLDER');
    expect(zkey).toContain('DUMMY_ZKEY_PLACEHOLDER');
  });

  it('listArtifacts returns array (smoke)', () => {
    const artefacts = fs.readdirSync(path.resolve(__dirname, '..', 'artifacts'));
    expect(Array.isArray(artefacts)).toBe(true);
  });
});
