import { describe, expect, it } from 'vitest';
import { PROBLEMS } from '@/data/problems';
import { LEVELS } from '@/data/curriculum';
import { LESSONS } from '@/data/lessons';

const approved = [
  ['fizz-buzz', 'find-the-child', 'happy-number'],
  ['contains-duplicate', 'two-sum', 'group-anagrams', 'rank-transform-of-an-array', 'sort-array-by-increasing-frequency', 'repeated-substring-pattern'],
  ['squares-of-a-sorted-array', 'three-sum', 'minimum-absolute-difference', 'sort-colors', 'backspace-string-compare'],
  ['longest-substring-without-repeating', 'subarray-product-less-than-k'],
  ['find-pivot-index', 'subarray-sum-equals-k'],
  ['valid-parentheses', 'simplify-path', 'daily-temperatures', 'decode-string', 'next-greater-element-i', 'remove-adjacent-duplicates-ii', 'reverse-substrings-between-parentheses', 'formula-weight'],
  ['koko-eating-bananas', 'ship-within-days', 'smallest-divisor'],
  ['best-time-to-buy-and-sell-stock', 'jump-game', 'jump-game-ii', 'minimum-food-buckets', 'best-time-to-buy-and-sell-stock-ii', 'eliminate-maximum-monsters', 'lexicographically-smallest-string', 'reconstruct-a-2-row-binary-matrix', 'integer-to-roman', 'reorganize-string'],
  ['climbing-stairs', 'house-robber', 'coin-change', 'unique-paths-ii', 'minimum-cost-for-tickets', 'triangle', 'longest-increasing-subsequence', 'longest-string-chain'],
  ['subsets', 'permutations'],
  ['diameter-endpoints', 'accounts-merge'],
  ['insert-delete-getrandom', 'maximum-team-size', 'number-of-steps-binary', 'adding-two-negabinary-numbers', 'sliding-window-maximum'],
  [],
];

describe('covers the exact approved path', () => {
  it('assigns every catalog problem once', () => {
    const slugs = LEVELS.flatMap((level) => [...level.required, ...level.extra]);
    expect(LEVELS.map((level) => level.id)).toEqual(Array.from({ length: 13 }, (_, index) => String(index).padStart(2, '0')));
    expect(slugs).toHaveLength(56);
    expect([...new Set(slugs)].sort()).toEqual(PROBLEMS.map((problem) => problem.slug).sort());
    expect(LEVELS[3].required).toEqual(['longest-substring-without-repeating', 'subarray-product-less-than-k']);
    expect(LEVELS.map((level) => [...level.required, ...level.extra])).toEqual(approved);
    for (const level of LEVELS) {
      const lesson = LESSONS[level.id];
      expect(lesson.skeleton.length).toBeGreaterThan(10);
      expect(lesson.steps.length).toBeGreaterThan(0);
      expect(lesson.counterexample.length).toBeGreaterThan(10);
    }
  });
});
