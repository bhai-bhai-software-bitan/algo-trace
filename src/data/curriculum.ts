import type { Level, LevelId } from '@/types/mastery';

export const WORLD_ID = 'coding';

export const LEVELS: readonly Level[] = [
  { id: '00', title: 'Fundamentals', objective: 'Name costs, edges, and a working JavaScript loop before any pattern.', required: ['fizz-buzz', 'find-the-child'], extra: ['happy-number'] },
  { id: '01', title: 'Arrays, strings and hashing', objective: 'Trade a linear scan for a map when you need a previous value.', required: ['contains-duplicate', 'two-sum', 'group-anagrams'], extra: ['rank-transform-of-an-array', 'sort-array-by-increasing-frequency', 'repeated-substring-pattern'] },
  { id: '02', title: 'Sorting and two pointers', objective: 'Sort once, then move two ends toward a target.', required: ['squares-of-a-sorted-array', 'three-sum'], extra: ['minimum-absolute-difference', 'sort-colors', 'backspace-string-compare'] },
  { id: '03', title: 'Sliding window', objective: 'Grow a contiguous range and shrink it only while the rule is broken.', required: ['longest-substring-without-repeating', 'subarray-product-less-than-k'], extra: [] },
  { id: '04', title: 'Prefix sums', objective: 'Turn a range question into a difference of prefixes.', required: ['find-pivot-index', 'subarray-sum-equals-k'], extra: [] },
  { id: '05', title: 'Stacks', objective: 'Match nested work and next-greater spans with a stack.', required: ['valid-parentheses', 'simplify-path', 'daily-temperatures', 'decode-string'], extra: ['next-greater-element-i', 'remove-adjacent-duplicates-ii', 'reverse-substrings-between-parentheses', 'formula-weight'] },
  { id: '06', title: 'Binary search', objective: 'Search the smallest answer whose feasibility check passes.', required: ['koko-eating-bananas', 'ship-within-days'], extra: ['smallest-divisor'] },
  { id: '07', title: 'Greedy', objective: 'Make the local choice that the constraints prove is safe.', required: ['best-time-to-buy-and-sell-stock', 'jump-game', 'jump-game-ii', 'minimum-food-buckets'], extra: ['best-time-to-buy-and-sell-stock-ii', 'eliminate-maximum-monsters', 'lexicographically-smallest-string', 'reconstruct-a-2-row-binary-matrix', 'integer-to-roman', 'reorganize-string'] },
  { id: '08', title: 'Dynamic programming', objective: 'Store overlapping answers instead of recomputing them.', required: ['climbing-stairs', 'house-robber', 'coin-change', 'unique-paths-ii', 'minimum-cost-for-tickets'], extra: ['triangle', 'longest-increasing-subsequence', 'longest-string-chain'] },
  { id: '09', title: 'Backtracking', objective: 'Build every valid choice and undo it.', required: ['subsets', 'permutations'], extra: [] },
  { id: '10', title: 'Graphs and trees', objective: 'Walk connections once and group them.', required: ['diameter-endpoints', 'accounts-merge'], extra: [] },
  { id: '11', title: 'Mixed practice', objective: 'Choose the pattern yourself, including sweep lines, simulation, and deques.', required: ['insert-delete-getrandom', 'maximum-team-size', 'number-of-steps-binary'], extra: ['adding-two-negabinary-numbers', 'sliding-window-maximum'] },
  { id: '12', title: 'Blind interview', objective: 'Solve mixed problems without being told the pattern.', required: [], extra: [] },
];

export function levelById(id: string): Level | undefined {
  return LEVELS.find((level) => level.id === id);
}

export function missionKey(id: LevelId, kind: string, slot: string): string {
  return `${WORLD_ID}:${id}:${kind}:${slot}`;
}

export function isLevelId(id: string): id is LevelId {
  return LEVELS.some((level) => level.id === id);
}
