import { describe, expect, it } from 'vitest';
import { matches } from '@/lib/mastery/compare';

describe('compare', () => {
  it('accepts either index order and rejects a partial pair', () => {
    expect(matches('indices', [], [0, 1], [1, 0])).toBe(true);
    expect(matches('indices', [], [0, 1], [0])).toBe(false);
  });
});
