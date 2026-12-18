import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LEVELS } from '@/data/curriculum';

describe('matches the undated curriculum', () => {
  it('lists the same levels without a deadline', () => {
    const guide = readFileSync('docs/interview-prep/30-day-plan.md', 'utf8');
    expect(guide).not.toMatch(/9 Jan/);
    for (const level of LEVELS) {
      expect(guide).toContain(`## ${level.id} · ${level.title}`);
      for (const slug of level.required) expect(guide).toContain(slug);
    }
  });
});
