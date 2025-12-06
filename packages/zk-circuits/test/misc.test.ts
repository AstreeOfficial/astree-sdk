import { describe, it, expect } from 'vitest';
import { listArtifacts } from '../src';

describe('zk-circuits misc', () => {
  it('listArtifacts returns at least two items', () => {
    const list = listArtifacts();
    expect(list.length).toBeGreaterThanOrEqual(2);
  });
});
