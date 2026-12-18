import type { BossVariant, Challenge, LevelId, QuizItem } from '@/types/mastery';
import type { TestCase } from '@/types/problem';

function example(id: string, args: unknown[], expected: unknown): TestCase {
  return { id, label: id, inputSummary: JSON.stringify(args), args, expected };
}

function challenge(input: Omit<Challenge, 'examples' | 'cases'> & { examples: TestCase[]; cases: TestCase[] }): Challenge {
  return input;
}

function quiz(level: LevelId, prompts: [string, string, string]): QuizItem[] {
  return prompts.map((prompt, index) => ({
    id: `${level}-q${index + 1}`,
    prompt,
    choices: ['hash map', 'two pointers or window', 'stack or search', 'dynamic programming or graph'],
    answer: index % 4,
  }));
}

function pair(level: LevelId, first: Challenge, second: Challenge): BossVariant[] {
  return [0, 1].map((slot) => ({
    id: `${level}-${slot === 0 ? 'a' : 'b'}`,
    levelId: level,
    replay: false,
    quiz: quiz(level, [
      'Which cue appears first in this prompt?',
      'Which structure keeps the scan linear?',
      'Which cost matches one pass plus the extra memory you named?',
    ]),
    problems: [slot === 0 ? first : second],
  }));
}

const bank: Record<LevelId, [Challenge, Challenge]> = {
  '00': [
    challenge({ id: 'sum-evens', title: 'Sum of evens', functionName: 'sumEvens', signature: 'function sumEvens(nums)', prompt: 'Return the sum of the even numbers. Odd numbers contribute nothing.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['One pass', 'Ignore odds'], examples: [example('ex', [[1, 2, 3, 4]], 6)], cases: [example('empty', [[]], 0), example('odds', [[1, 3, 5]], 0), example('neg', [[-2, 2, 7]], 0)] }),
    challenge({ id: 'count-vowels', title: 'Count vowels', functionName: 'countVowels', signature: 'function countVowels(text)', prompt: 'Return how many vowels a, e, i, o, or u appear. Matching is lowercase only.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Scan once', 'Ignore uppercase and consonants'], examples: [example('ex', ['aeib'], 3)], cases: [example('empty', [''], 0), example('none', ['xyz'], 0), example('upper', ['Aei'], 2)] }),
  ],
  '01': [
    challenge({ id: 'pair-exists', title: 'Pair exists', functionName: 'pairExists', signature: 'function pairExists(nums, target)', prompt: 'Return true when two different indexes add to target.', rule: 'exact', time: 'O(n)', space: 'O(n)', rubric: ['Check before storing', 'Do not reuse one index'], examples: [example('ex', [[2, 7, 3], 9], true)], cases: [example('same', [[3, 3], 6], true), example('miss', [[1, 2, 4], 8], false), example('one', [[5], 5], false)] }),
    challenge({ id: 'first-unique', title: 'First unique', functionName: 'firstUnique', signature: 'function firstUnique(text)', prompt: 'Return the first character that appears once, or an empty string.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Count then scan', 'Preserve first order'], examples: [example('ex', ['leetcode'], 'l')], cases: [example('none', ['aabb'], ''), example('later', ['aab'], 'b'), example('empty', [''], '')] }),
  ],
  '02': [
    challenge({ id: 'has-difference', title: 'Sorted difference', functionName: 'hasDifference', signature: 'function hasDifference(nums, gap)', prompt: 'nums is sorted. Return true when two values differ by gap.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Move the smaller side', 'Do not sort again'], examples: [example('ex', [[1, 3, 5], 2], true)], cases: [example('zero', [[1, 1, 2], 0], true), example('miss', [[1, 2, 4], 5], false), example('empty', [[], 1], false)] }),
    challenge({ id: 'square-ends', title: 'Square ends', functionName: 'squareEnds', signature: 'function squareEnds(nums)', prompt: 'nums is sorted and may contain negatives. Return the squares in nondecreasing order.', rule: 'exact', time: 'O(n)', space: 'O(n)', rubric: ['Compare absolute ends', 'Write from the back'], examples: [example('ex', [[-2, 0, 3]], [0, 4, 9])], cases: [example('neg', [[-3, -1]], [1, 9]), example('pos', [[1, 2]], [1, 4]), example('empty', [[]], [])] }),
  ],
  '03': [
    challenge({ id: 'longest-ones', title: 'Longest ones after flips', functionName: 'longestOnes', signature: 'function longestOnes(nums, k)', prompt: 'nums contains only 0 and 1. Return the longest subarray of ones you can make by flipping at most k zeros.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Shrink while zeros exceed k', 'Do not reset the whole window'], examples: [example('ex', [[1, 0, 1], 1], 3)], cases: [example('none', [[0, 0], 0], 0), example('all', [[1, 1], 0], 2), example('budget', [[0, 1, 0], 1], 2)] }),
    challenge({ id: 'shortest-sum', title: 'Shortest covering sum', functionName: 'shortestSum', signature: 'function shortestSum(nums, target)', prompt: 'nums contains positive numbers. Return the length of the shortest subarray whose sum is at least target, or 0 when none exists.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Shrink while the sum still qualifies', 'Positives make the window safe'], examples: [example('ex', [[2, 3, 1, 2], 6], 3)], cases: [example('none', [[1, 1], 5], 0), example('one', [[8], 8], 1), example('exact', [[1, 2, 3], 3], 1)] }),
  ],
  '04': [
    challenge({ id: 'range-total', title: 'Range total', functionName: 'rangeTotal', signature: 'function rangeTotal(nums, left, right)', prompt: 'Return the sum of nums from left through right, inclusive.', rule: 'exact', time: 'O(n)', space: 'O(n)', rubric: ['Build a prefix', 'Subtract the prefix before left'], examples: [example('ex', [[1, 2, 3, 4], 1, 3], 9)], cases: [example('start', [[4, 5], 0, 0], 4), example('all', [[1, 1, 1], 0, 2], 3), example('tail', [[2, 8, 1], 2, 2], 1)] }),
    challenge({ id: 'divisible-count', title: 'Divisible subarrays', functionName: 'divisibleCount', signature: 'function divisibleCount(nums, k)', prompt: 'Return how many subarrays have a sum divisible by k. k is positive.', rule: 'exact', time: 'O(n)', space: 'O(k)', rubric: ['Track prefix remainders', 'Seed remainder 0'], examples: [example('ex', [[4, 5, 0], 5], 3)], cases: [example('none', [[1], 2], 0), example('self', [[2, 2], 2], 3), example('zero', [[0], 1], 1)] }),
  ],
  '05': [
    challenge({ id: 'matched-brackets', title: 'Matched brackets', functionName: 'matchedBrackets', signature: 'function matchedBrackets(text)', prompt: 'Return true when (), [], and {} are correctly nested.', rule: 'exact', time: 'O(n)', space: 'O(n)', rubric: ['Push openings', 'Reject a bad close'], examples: [example('ex', ['()[]{}'], true)], cases: [example('bad', ['(' + ']'], false), example('open', ['('], false), example('empty', [''], true)] }),
    challenge({ id: 'next-warmer', title: 'Days until warmer', functionName: 'daysUntilWarmer', signature: 'function daysUntilWarmer(temps)', prompt: 'For each day, return how many days pass before a strictly warmer temperature. Use 0 when none exists.', rule: 'exact', time: 'O(n)', space: 'O(n)', rubric: ['Store indexes', 'Pop colder days'], examples: [example('ex', [[73, 74]], [1, 0])], cases: [example('fall', [[5, 4, 3]], [0, 0, 0]), example('equal', [[2, 2]], [0, 0]), example('one', [[9]], [0])] }),
  ],
  '06': [
    challenge({ id: 'min-speed', title: 'Minimum eating speed', functionName: 'minSpeed', signature: 'function minSpeed(piles, hours)', prompt: 'Each hour you eat one pile at the chosen speed, rounding that pile up. Return the minimum integer speed that finishes within hours.', rule: 'exact', time: 'O(n log R)', space: 'O(1)', rubric: ['Search the speed', 'A working speed means try slower'], examples: [example('ex', [[3, 6, 7], 8], 3)], cases: [example('tight', [[8], 1], 8), example('easy', [[1, 1], 4], 1), example('two', [[5, 5], 2], 5)] }),
    challenge({ id: 'min-capacity', title: 'Minimum ship capacity', functionName: 'minCapacity', signature: 'function minCapacity(weights, days)', prompt: 'Packages stay in order. Return the smallest capacity that ships them within days.', rule: 'exact', time: 'O(n log R)', space: 'O(1)', rubric: ['Capacity is monotonic', 'A package larger than capacity is impossible'], examples: [example('ex', [[1, 2, 3], 3], 3)], cases: [example('one', [[4, 5], 1], 9), example('split', [[4, 5], 2], 5), example('heavy', [[3], 1], 3)] }),
  ],
  '07': [
    challenge({ id: 'one-profit', title: 'One stock profit', functionName: 'oneProfit', signature: 'function oneProfit(prices)', prompt: 'Return the maximum profit from one buy and a later sell. Return 0 when no profit exists.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Track the cheapest buy', 'Sell only after that buy'], examples: [example('ex', [[7, 1, 5, 3]], 4)], cases: [example('fall', [[5, 4, 3]], 0), example('flat', [[2, 2]], 0), example('rise', [[1, 2]], 1)] }),
    challenge({ id: 'reach-end', title: 'Reach the end', functionName: 'reachEnd', signature: 'function reachEnd(nums)', prompt: 'nums[i] is the farthest jump from i. Return true when the last index is reachable.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Track the farthest reach', 'Stop when the index passes it'], examples: [example('ex', [[2, 3, 1, 1, 4]], true)], cases: [example('stuck', [[3, 2, 1, 0, 4]], false), example('one', [[0]], true), example('zero', [[0, 1]], false)] }),
  ],
  '08': [
    challenge({ id: 'stair-ways', title: 'Stair ways', functionName: 'stairWays', signature: 'function stairWays(n)', prompt: 'You climb 1 or 2 stairs. Return how many ways reach n.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Each stair reuses two previous answers', 'Seed 1 and 2'], examples: [example('ex', [3], 3)], cases: [example('one', [1], 1), example('two', [2], 2), example('four', [4], 5)] }),
    challenge({ id: 'rob-line', title: 'Rob a line', functionName: 'robLine', signature: 'function robLine(nums)', prompt: 'You cannot rob adjacent houses. Return the maximum amount.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Skip or take', 'Keep two rolling states'], examples: [example('ex', [[2, 7, 9]], 11)], cases: [example('one', [[4]], 4), example('two', [[2, 1]], 2), example('empty', [[]], 0)] }),
  ],
  '09': [
    challenge({ id: 'subset-count', title: 'Subset count', functionName: 'subsetCount', signature: 'function subsetCount(nums)', prompt: 'Return how many subsets the distinct numbers have, including the empty subset.', rule: 'exact', time: 'O(2^n)', space: 'O(n)', rubric: ['Every element is in or out', 'Count the empty subset'], examples: [example('ex', [[1, 2]], 4)], cases: [example('empty', [[]], 1), example('one', [[5]], 2), example('three', [[1, 2, 3]], 8)] }),
    challenge({ id: 'perm-count', title: 'Permutation count', functionName: 'permCount', signature: 'function permCount(nums)', prompt: 'Return how many permutations the distinct numbers have.', rule: 'exact', time: 'O(n!)', space: 'O(n)', rubric: ['Choose each unused value', 'Empty input has one empty permutation'], examples: [example('ex', [[1, 2]], 2)], cases: [example('empty', [[]], 1), example('one', [[4]], 1), example('three', [[1, 2, 3]], 6)] }),
  ],
  '10': [
    challenge({ id: 'component-count', title: 'Component count', functionName: 'componentCount', signature: 'function componentCount(n, edges)', prompt: 'An undirected graph has n nodes numbered from 0. Return how many connected components it has.', rule: 'exact', time: 'O(V+E)', space: 'O(V)', rubric: ['Visit each node once', 'Count a fresh start'], examples: [example('ex', [4, [[0, 1], [2, 3]]], 2)], cases: [example('none', [2, []], 2), example('one', [1, []], 1), example('line', [3, [[0, 1], [1, 2]]], 1)] }),
    challenge({ id: 'same-group', title: 'Same group', functionName: 'sameGroup', signature: 'function sameGroup(n, edges, a, b)', prompt: 'Return true when a and b are connected through the undirected edges.', rule: 'exact', time: 'O(V+E)', space: 'O(V)', rubric: ['Search from a', 'Do not revisit nodes'], examples: [example('ex', [3, [[0, 1], [1, 2]], 0, 2], true)], cases: [example('apart', [3, [[0, 1]], 0, 2], false), example('self', [2, [], 1, 1], true), example('direct', [2, [[0, 1]], 1, 0], true)] }),
  ],
  '11': [
    challenge({ id: 'window-max', title: 'First window maximum', functionName: 'windowMax', signature: 'function windowMax(nums, k)', prompt: 'Return the maximum in every contiguous window of size k.', rule: 'exact', time: 'O(n)', space: 'O(k)', rubric: ['Keep indexes decreasing by value', 'Drop indexes outside the window'], examples: [example('ex', [[1, 3, 2], 2], [3, 3])], cases: [example('one', [[4], 1], [4]), example('fall', [[5, 4, 3], 2], [5, 4]), example('rise', [[1, 2, 3], 3], [3])] }),
    challenge({ id: 'binary-steps', title: 'Binary increment steps', functionName: 'binarySteps', signature: 'function binarySteps(bits)', prompt: 'bits is a binary number as a string. Count steps to reduce it to 1: divide evens by two and subtract one from odds.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Even means a trailing zero', 'Do not convert huge values to a floating number'], examples: [example('ex', ['110'], 3)], cases: [example('one', ['1'], 0), example('two', ['10'], 1), example('three', ['11'], 2)] }),
  ],
  '12': [
    challenge({ id: 'mixed-pair', title: 'Mixed pair', functionName: 'mixedPair', signature: 'function mixedPair(nums, target)', prompt: 'Return true if two different values sum to target. The prompt does not name a pattern.', rule: 'exact', time: 'O(n)', space: 'O(n)', rubric: ['Choose from the constraint', 'Explain the choice before coding'], examples: [example('ex', [[1, 4, 5], 9], true)], cases: [example('miss', [[1, 2], 4], false), example('dup', [[4, 4], 8], true), example('empty', [[], 0], false)] }),
    challenge({ id: 'mixed-window', title: 'Mixed window', functionName: 'mixedWindow', signature: 'function mixedWindow(text)', prompt: 'Return the length of the longest substring without a repeated character.', rule: 'exact', time: 'O(n)', space: 'O(k)', rubric: ['Shrink only the broken edge', 'Do not ask for the pattern name first'], examples: [example('ex', ['abcabcbb'], 3)], cases: [example('same', ['bbbb'], 1), example('empty', [''], 0), example('pair', ['au'], 2)] }),
  ],
};

export function variantsFor(level: LevelId): BossVariant[] {
  if (level === '12') {
    const [first, second] = bank['12'];
    const otherA = challenge({ id: 'mixed-gain', title: 'Mixed gain', functionName: 'mixedGain', signature: 'function mixedGain(prices)', prompt: 'Return the best profit from one later sell, or 0.', rule: 'exact', time: 'O(n)', space: 'O(1)', rubric: ['Track the low price', 'Explain why one pass is enough'], examples: [example('ex', [[2, 5, 1, 3]], 3)], cases: [example('fall', [[4, 3]], 0), example('flat', [[1, 1]], 0), example('late', [[9, 1, 8]], 7)] });
    const otherB = { ...second, id: 'mixed-brackets', title: 'Mixed brackets', functionName: 'mixedBrackets', signature: 'function mixedBrackets(text)', prompt: 'Return true when round brackets are balanced.', examples: [example('ex', ['(())'], true)], cases: [example('bad', ['(()'], false), example('empty', [''], true), example('close', [')('], false)] };
    return [
      { id: '12-a', levelId: '12', replay: false, quiz: quiz('12', ['What do you inspect before naming a pattern?', 'Which cost do you state before coding?', 'What do you do when the first pattern fails a case?']), problems: [first, second] },
      { id: '12-b', levelId: '12', replay: false, quiz: quiz('12', ['Which constraint changes the pattern?', 'What belongs in the spoken explanation?', 'When is a second attempt a replay?']), problems: [otherA, otherB] },
    ];
  }
  return pair(level, bank[level][0], bank[level][1]);
}

export function allBossVariants(): BossVariant[] {
  return (Object.keys(bank) as LevelId[]).flatMap((level) => variantsFor(level));
}
