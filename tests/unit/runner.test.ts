import { describe, expect, it } from 'vitest';
import { runCases } from '@/lib/engine/runner';
import { PROBLEMS } from '@/data/problems';
import { LEVELS } from '@/data/curriculum';
import { bossesFor } from '@/data/bosses';
import { bossSolutions, wrongBossSolutions } from '../fixtures/boss-solutions';
import { matches } from '@/lib/mastery/compare';
import { practiceFor } from '@/data/practice';

describe('runner', () => {
  it('executes grade independently from trace', async () => {
    const grade = await runCases({
      id: 'grade',
      source: 'function count(){ let n = 0; for (let i = 0; i < 600; i++) n++; return n; }',
      functionName: 'count',
      cases: [{ id: 'c', args: [] }],
      mode: 'grade',
    }, new AbortController().signal);
    expect(grade.cases[0].value).toBe(600);
    const trace = await runCases({
      id: 'trace',
      source: 'function count(){ let n = 0; for (let i = 0; i < 600; i++) { n++; } return n; }',
      functionName: 'count',
      cases: [{ id: 'c', args: [] }],
      mode: 'trace',
      tracked: ['n'],
    }, new AbortController().signal);
    expect(trace.cases[0].error?.kind).toBe('trace-limit');
  });

  it('isolates every case', async () => {
    const result = await runCases({
      id: 'probe',
      source: 'function probe(){ return [typeof document, typeof fetch, typeof indexedDB, typeof localStorage]; }',
      functionName: 'probe',
      cases: [{ id: 'c', args: [] }],
      mode: 'grade',
    }, new AbortController().signal);
    const availability = result.cases[0].value;
    expect(availability).toEqual(['undefined', 'undefined', 'undefined', 'undefined']);
  });

  it('cancels without recording failure', async () => {
    const controller = new AbortController();
    controller.abort();
    const afterCancel = await runCases({
      id: 'stop',
      source: 'function count(){ return 1 }',
      functionName: 'count',
      cases: [{ id: 'c', args: [] }],
      mode: 'grade',
    }, controller.signal);
    expect(afterCancel.error?.kind).toBe('cancelled');
  });

  it('checks the complete bank', async () => {
    for (const problem of PROBLEMS) {
      const spec = practiceFor(problem.slug);
      const result = await runCases({
        id: problem.slug,
        source: problem.code,
        functionName: problem.functionName,
        cases: spec.requiredCases.map((testCase) => ({ id: testCase.id, args: testCase.args })),
        mode: 'grade',
      }, new AbortController().signal);
      result.cases.forEach((item, index) => {
        expect(matches(spec.rule, spec.requiredCases[index].args, spec.requiredCases[index].expected, item.value), problem.slug).toBe(true);
      });
    }
    const challenges = LEVELS.flatMap((level) => bossesFor(level.id).flatMap((variant) => variant.problems));
    for (const challenge of challenges) {
      const good = await runCases({
        id: challenge.id,
        source: bossSolutions[challenge.functionName],
        functionName: challenge.functionName,
        cases: [...challenge.examples, ...challenge.cases].map((testCase) => ({ id: testCase.id, args: testCase.args })),
        mode: 'grade',
      }, new AbortController().signal);
      [...challenge.examples, ...challenge.cases].forEach((testCase, index) => {
        expect(matches(challenge.rule, testCase.args, testCase.expected, good.cases[index].value), challenge.id).toBe(true);
      });
    }
    const wrong = await runCases({
      id: 'wrong',
      source: wrongBossSolutions.sumEvens,
      functionName: 'sumEvens',
      cases: [{ id: 'c', args: [[1, 2]] }],
      mode: 'grade',
    }, new AbortController().signal);
    expect(wrong.cases[0].value).not.toBe(2);
  });
});
