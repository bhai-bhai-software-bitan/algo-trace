export type StudyPhaseId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K';

export interface StudyDay {
  day: number;
  /** Calendar date label for the Dec 9 → Jan 9 crash */
  dateLabel: string;
  phase: StudyPhaseId;
  pattern: string;
  primarySlug: string;
  optionalSlugs?: string[];
  note?: string;
}

export interface StudyPhase {
  id: StudyPhaseId;
  title: string;
  dayRange: string;
}

export const STUDY_START = '2025-12-09';
export const STUDY_GOAL = '2026-01-09';

export const STUDY_PHASES: StudyPhase[] = [
  { id: 'A', title: 'Basics + Hash / Arrays', dayRange: '1–2' },
  { id: 'B', title: 'Two Pointers', dayRange: '3–4' },
  { id: 'C', title: 'Sliding Window', dayRange: '5–6' },
  { id: 'D', title: 'Prefix Sum + Hash', dayRange: '7–8' },
  { id: 'E', title: 'Stack / Monotonic Stack', dayRange: '9–11' },
  { id: 'F', title: 'Binary Search on answer', dayRange: '12–13' },
  { id: 'G', title: 'Greedy', dayRange: '14–16' },
  { id: 'H', title: '1D / Grid DP', dayRange: '17–20' },
  { id: 'I', title: 'Backtracking + Graph / UF', dayRange: '21–22' },
  { id: 'J', title: 'Leftover company sims', dayRange: '23–24' },
  { id: 'K', title: 'Mixed / unknown', dayRange: '25–31' },
];

export const STUDY_DAYS: StudyDay[] = [
  {
    day: 1,
    dateLabel: '9 Dec',
    phase: 'A',
    pattern: 'Basics + Hash',
    primarySlug: 'two-sum',
    note: 'Skim docs/interview-prep/basics.md',
  },
  {
    day: 2,
    dateLabel: '10 Dec',
    phase: 'A',
    pattern: 'Hash / Arrays',
    primarySlug: 'contains-duplicate',
    optionalSlugs: ['group-anagrams'],
  },
  {
    day: 3,
    dateLabel: '11 Dec',
    phase: 'B',
    pattern: 'Two Pointers',
    primarySlug: 'squares-of-a-sorted-array',
    optionalSlugs: ['backspace-string-compare'],
  },
  {
    day: 4,
    dateLabel: '12 Dec',
    phase: 'B',
    pattern: 'Two Pointers',
    primarySlug: 'three-sum',
    optionalSlugs: ['sort-colors'],
  },
  {
    day: 5,
    dateLabel: '13 Dec',
    phase: 'C',
    pattern: 'Sliding Window',
    primarySlug: 'longest-substring-without-repeating',
  },
  {
    day: 6,
    dateLabel: '14 Dec',
    phase: 'C',
    pattern: 'Sliding Window',
    primarySlug: 'subarray-product-less-than-k',
    optionalSlugs: ['sliding-window-maximum'],
    note: 'Hard optional only if ahead',
  },
  {
    day: 7,
    dateLabel: '15 Dec',
    phase: 'D',
    pattern: 'Prefix Sum',
    primarySlug: 'find-pivot-index',
  },
  {
    day: 8,
    dateLabel: '16 Dec',
    phase: 'D',
    pattern: 'Prefix + Hash',
    primarySlug: 'subarray-sum-equals-k',
  },
  {
    day: 9,
    dateLabel: '17 Dec',
    phase: 'E',
    pattern: 'Stack',
    primarySlug: 'valid-parentheses',
  },
  {
    day: 10,
    dateLabel: '18 Dec',
    phase: 'E',
    pattern: 'Monotonic Stack',
    primarySlug: 'daily-temperatures',
    optionalSlugs: ['next-greater-element-i'],
  },
  {
    day: 11,
    dateLabel: '19 Dec',
    phase: 'E',
    pattern: 'Stack',
    primarySlug: 'decode-string',
    optionalSlugs: ['simplify-path'],
  },
  {
    day: 12,
    dateLabel: '20 Dec',
    phase: 'F',
    pattern: 'Binary Search on answer',
    primarySlug: 'koko-eating-bananas',
  },
  {
    day: 13,
    dateLabel: '21 Dec',
    phase: 'F',
    pattern: 'Binary Search on answer',
    primarySlug: 'ship-within-days',
    optionalSlugs: ['smallest-divisor'],
  },
  {
    day: 14,
    dateLabel: '22 Dec',
    phase: 'G',
    pattern: 'Greedy',
    primarySlug: 'jump-game',
  },
  {
    day: 15,
    dateLabel: '23 Dec',
    phase: 'G',
    pattern: 'Greedy',
    primarySlug: 'jump-game-ii',
  },
  {
    day: 16,
    dateLabel: '24 Dec',
    phase: 'G',
    pattern: 'Greedy',
    primarySlug: 'best-time-to-buy-and-sell-stock-ii',
    optionalSlugs: ['eliminate-maximum-monsters'],
  },
  {
    day: 17,
    dateLabel: '25 Dec',
    phase: 'H',
    pattern: '1D DP',
    primarySlug: 'climbing-stairs',
  },
  {
    day: 18,
    dateLabel: '26 Dec',
    phase: 'H',
    pattern: '1D DP',
    primarySlug: 'house-robber',
  },
  {
    day: 19,
    dateLabel: '27 Dec',
    phase: 'H',
    pattern: '1D DP',
    primarySlug: 'coin-change',
  },
  {
    day: 20,
    dateLabel: '28 Dec',
    phase: 'H',
    pattern: 'Grid / DP',
    primarySlug: 'unique-paths-ii',
    optionalSlugs: ['minimum-cost-for-tickets'],
  },
  {
    day: 21,
    dateLabel: '29 Dec',
    phase: 'I',
    pattern: 'Backtracking',
    primarySlug: 'subsets',
  },
  {
    day: 22,
    dateLabel: '30 Dec',
    phase: 'I',
    pattern: 'Backtracking + UF',
    primarySlug: 'permutations',
    optionalSlugs: ['accounts-merge'],
  },
  {
    day: 23,
    dateLabel: '31 Dec',
    phase: 'J',
    pattern: 'Sims / leftover',
    primarySlug: 'integer-to-roman',
    optionalSlugs: ['fizz-buzz'],
  },
  {
    day: 24,
    dateLabel: '1 Jan',
    phase: 'J',
    pattern: 'Sims / leftover',
    primarySlug: 'reorganize-string',
    optionalSlugs: ['maximum-team-size'],
  },
  {
    day: 25,
    dateLabel: '2 Jan',
    phase: 'K',
    pattern: 'Mixed',
    primarySlug: 'insert-delete-getrandom',
    note: 'Optional: name-the-pattern drill ×10',
  },
  {
    day: 26,
    dateLabel: '3 Jan',
    phase: 'K',
    pattern: 'Mixed',
    primarySlug: 'best-time-to-buy-and-sell-stock',
    optionalSlugs: ['diameter-endpoints'],
  },
  {
    day: 27,
    dateLabel: '4 Jan',
    phase: 'K',
    pattern: 'Mixed',
    primarySlug: 'remove-adjacent-duplicates-ii',
  },
  {
    day: 28,
    dateLabel: '5 Jan',
    phase: 'K',
    pattern: 'Mixed',
    primarySlug: 'triangle',
    optionalSlugs: ['longest-increasing-subsequence'],
  },
  {
    day: 29,
    dateLabel: '6 Jan',
    phase: 'K',
    pattern: 'Mixed',
    primarySlug: 'accounts-merge',
  },
  {
    day: 30,
    dateLabel: '7 Jan',
    phase: 'K',
    pattern: 'Mixed',
    primarySlug: 'sliding-window-maximum',
    note: 'Or re-do your weakest pattern miss',
  },
  {
    day: 31,
    dateLabel: '8–9 Jan',
    phase: 'K',
    pattern: 'Mixed / wrap',
    primarySlug: 'two-sum',
    note: 'Re-solve two misses from the month; rewrite 10 templates from memory',
    optionalSlugs: ['house-robber', 'koko-eating-bananas'],
  },
];

export function studyDaysByPhase(phaseId: StudyPhaseId): StudyDay[] {
  return STUDY_DAYS.filter((day) => day.phase === phaseId);
}

export { LEVELS, levelById } from './curriculum';
export { LESSONS } from './lessons';
export type { Level, Lesson, LevelId } from '@/types/mastery';

export function allStudySlugs(): string[] {
  const slugs = new Set<string>();
  for (const day of STUDY_DAYS) {
    slugs.add(day.primarySlug);
    for (const optional of day.optionalSlugs ?? []) slugs.add(optional);
  }
  return [...slugs];
}
