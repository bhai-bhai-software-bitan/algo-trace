import { executeCase } from '@/lib/engine/guest';
import type { RunRequest, RunResult } from '@/lib/engine/protocol';

export async function runCases(request: RunRequest, signal: AbortSignal): Promise<RunResult> {
  if (signal.aborted) return { id: request.id, cases: [], error: { kind: 'cancelled', message: 'Cancelled.' } };
  const cases = [];
  for (const testCase of request.cases) {
    if (signal.aborted) return { id: request.id, cases, error: { kind: 'cancelled', message: 'Cancelled.' } };
    cases.push(await executeCase({
      source: request.source,
      functionName: request.functionName,
      testCase,
      mode: request.mode,
      tracked: request.tracked ?? [],
      signal,
    }));
  }
  return { id: request.id, cases };
}
