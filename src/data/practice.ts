import { PROBLEMS } from '@/data/problems';
import type { AnswerRule, PracticeSpec } from '@/types/mastery';

const rules: Record<string, AnswerRule> = {
  'group-anagrams': 'groups',
  'three-sum': 'groups',
  subsets: 'groups',
  permutations: 'groups',
  'accounts-merge': 'groups',
  'two-sum': 'indices',
  'diameter-endpoints': 'diameter',
  'reorganize-string': 'reorganized',
  'reconstruct-a-2-row-binary-matrix': 'matrix',
  'insert-delete-getrandom': 'randomized-set',
};

export function practiceFor(slug: string): PracticeSpec {
  const problem = PROBLEMS.find((entry) => entry.slug === slug);
  if (!problem) throw new Error(`Unknown practice problem: ${slug}`);
  const adapted = (problem.context ?? '').toLowerCase().includes('version');
  return {
    slug,
    signature: `function ${problem.functionName}(/* see the prompt */)`,
    constraints: problem.description,
    provenance: !problem.companies?.length ? 'foundation' : adapted ? 'adapted' : 'reported',
    requiredCases: problem.testCases.map((testCase) => ({ ...testCase, args: structuredClone(testCase.args) })),
    rule: rules[slug] ?? 'exact',
    review: {
      explanation: `${problem.title} is a ${problem.algorithms?.[0] ?? 'direct'} exercise. ${problem.description}`,
      skeleton: `function ${problem.functionName}() {\n  // recall the pattern, then fill this in\n}\n`,
      trickyInput: problem.testCases[0]?.inputSummary ?? 'the empty input',
      costs: 'State the loops and extra memory before comparing with the reference.',
    },
  };
}

export function allPractice(): PracticeSpec[] {
  return PROBLEMS.map((problem) => practiceFor(problem.slug));
}
