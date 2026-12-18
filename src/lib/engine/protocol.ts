import type { TraceSnapshot } from '@/types/problem';

export type RunMode = 'grade' | 'trace';

export interface RunCase {
  id: string;
  args: unknown[];
}

export interface RunRequest {
  id: string;
  source: string;
  functionName: string;
  cases: RunCase[];
  mode: RunMode;
  tracked?: string[];
}

export interface CaseResult {
  id: string;
  value?: unknown;
  timeline?: TraceSnapshot[];
  error?: { kind: 'wrong-answer' | 'trace-limit' | 'cancelled' | 'runtime' | 'infrastructure'; message: string };
}

export interface RunResult {
  id: string;
  cases: CaseResult[];
  error?: { kind: 'cancelled' | 'infrastructure'; message: string };
}
