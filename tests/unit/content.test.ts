import { describe, expect, it } from 'vitest';
import { matches } from '@/lib/mastery/compare';
import { LEVELS } from '@/data/curriculum';
import { bossesFor } from '@/data/bosses';
import { allPractice } from '@/data/practice';
import { PROBLEMS } from '@/data/problems';

describe('grades equivalent results without dropping multiplicity', () => {
  it('compares groups by contents and count', () => {
    expect(matches('groups', [], [['a', 'a'], ['b']], [['b'], ['a', 'a']])).toBe(true);
    expect(matches('groups', [], [['a', 'a'], ['b']], [['b'], ['a']])).toBe(false);
  });
});

describe('keeps bosses out of practice', () => {
  it('publishes 26 variants and 28 programs', () => {
    const variants = LEVELS.flatMap((level) => bossesFor(level.id));
    const problems = variants.flatMap((variant) => variant.problems);
    expect(variants).toHaveLength(26);
    expect(problems).toHaveLength(28);
    expect(new Set(problems.map((problem) => problem.id)).size).toBe(28);
    expect(allPractice()).toHaveLength(56);
    for (const variant of variants) {
      expect(variant.quiz).toHaveLength(3);
      expect(variant.problems.every((problem) => problem.rubric.length > 0 && problem.cases.length >= 3)).toBe(true);
      expect(variant.problems.every((problem) => !PROBLEMS.some((entry) => entry.slug === problem.id))).toBe(true);
    }
    expect(allPractice().find((item) => item.slug === 'formula-weight')?.provenance).toBe('adapted');
    expect(allPractice().find((item) => item.slug === 'contains-duplicate')?.provenance).toBe('foundation');
  });
});
