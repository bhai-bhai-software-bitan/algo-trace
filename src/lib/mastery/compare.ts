import type { AnswerRule } from '@/types/mastery';

function groupKey(value: unknown): string {
  if (!Array.isArray(value)) return JSON.stringify(value);
  return JSON.stringify([...value].map((item) => JSON.stringify(item)).sort());
}

function sameGroups(expected: unknown, actual: unknown): boolean {
  if (!Array.isArray(expected) || !Array.isArray(actual) || expected.length !== actual.length) return false;
  const left = expected.map(groupKey).sort();
  const right = actual.map(groupKey).sort();
  return left.every((item, index) => item === right[index]);
}

function samePair(expected: unknown, actual: unknown): boolean {
  if (!Array.isArray(expected) || !Array.isArray(actual) || expected.length !== 2 || actual.length !== 2) return false;
  return groupKey(expected) === groupKey(actual);
}

function sameCounts(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  const count = (value: string) => {
    const map = new Map<string, number>();
    for (const char of value) map.set(char, (map.get(char) ?? 0) + 1);
    return [...map.entries()].sort().join();
  };
  return count(left) === count(right);
}

function noAdjacentDuplicate(value: string): boolean {
  for (let index = 1; index < value.length; index += 1) {
    if (value[index] === value[index - 1]) return false;
  }
  return true;
}

export function matches(rule: AnswerRule, _args: unknown[], expected: unknown, actual: unknown): boolean {
  if (rule === 'groups') return sameGroups(expected, actual);
  if (rule === 'indices' || rule === 'pair' || rule === 'diameter') return samePair(expected, actual);
  if (rule === 'reorganized') {
    return typeof expected === 'string' && typeof actual === 'string' && sameCounts(expected, actual) && noAdjacentDuplicate(actual);
  }
  if (rule === 'randomized-set') {
    if (!Array.isArray(expected) || !Array.isArray(actual) || expected.length !== actual.length) return false;
    return expected.every((item, index) => item === null || item === actual[index]);
  }
  return JSON.stringify(expected) === JSON.stringify(actual);
}
