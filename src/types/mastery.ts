import type { TestCase } from '@/types/problem';

export type LevelId =
  | '00'
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12';

export type MissionKind = 'lesson' | 'walkthrough' | 'practice' | 'resolve';

export interface Level {
  id: LevelId;
  title: string;
  objective: string;
  required: string[];
  extra: string[];
}

export interface LessonStep {
  title: string;
  body: string;
}

export interface Lesson {
  levelId: LevelId;
  when: string;
  whenNot: string;
  counterexample: string;
  skeleton: string;
  costs: string;
  trickyInput: string;
  steps: LessonStep[];
}

export type AnswerRule =
  | 'exact'
  | 'groups'
  | 'indices'
  | 'pair'
  | 'diameter'
  | 'reorganized'
  | 'matrix'
  | 'randomized-set';

export interface Review {
  explanation: string;
  skeleton: string;
  trickyInput: string;
  costs: string;
}

export interface PracticeSpec {
  slug: string;
  signature: string;
  constraints: string;
  provenance: 'reported' | 'adapted' | 'foundation';
  requiredCases: TestCase[];
  rule: AnswerRule;
  review: Review;
}

export interface QuizItem {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
}

export interface Challenge {
  id: string;
  title: string;
  prompt: string;
  functionName: string;
  signature: string;
  examples: TestCase[];
  cases: TestCase[];
  rule: AnswerRule;
  time: string;
  space: string;
  rubric: string[];
}

export interface BossVariant {
  id: string;
  levelId: LevelId;
  replay: boolean;
  quiz: QuizItem[];
  problems: Challenge[];
}

export type MissKind = 'pattern' | 'bug' | 'complexity';

export interface EditorState {
  text: string;
  selectionStart: number;
  selectionEnd: number;
}

export interface PracticeRecord {
  slug: string;
  draft: EditorState | null;
  passingSource: string | null;
  customCases: TestCase[];
  selectedCaseId: string | null;
  reviewed: boolean;
  needsReview: boolean;
  pausedStep: number | null;
  hintOpen: boolean;
}

export interface AttemptDraft {
  challengeId: string;
  editor: EditorState;
  time: string;
  space: string;
  justification: string;
  confirmed: boolean;
}

export interface BossAttempt {
  id: string;
  levelId: LevelId;
  variantId: string;
  status: 'open' | 'failed' | 'self-review' | 'passed';
  quizOrder: string[];
  answers: Record<string, number>;
  drafts: AttemptDraft[];
  sourceRevision: number;
  runId: string | null;
  misses: MissKind[];
  note: string;
}

export interface Profile {
  schemaVersion: 1;
  curriculumVersion: 1;
  missions: Record<string, boolean>;
  history: { day?: number; slug: string; note: string }[];
  practice: Record<string, PracticeRecord>;
  attempts: BossAttempt[];
  active: BossAttempt | null;
  revisions: { id: string; levelId: LevelId; kind: MissKind; slug?: string; note: string; open: boolean }[];
  finalSlots: [string, string] | null;
  cursor: { levelId: LevelId; mission: string; mode: 'lesson' | 'practice' | 'boss' | 'review' } | null;
  legacyMigrated: boolean;
  warnings: string[];
}

export interface Summary {
  unlocked: LevelId[];
  mastered: LevelId[];
  xp: number;
  worldComplete: boolean;
}

export interface Activity {
  levelId: LevelId;
  mission: string;
  kind: MissionKind | 'boss';
  slug?: string;
}

export interface Report {
  attempts: number;
  firstPasses: LevelId[];
  misses: Record<MissKind, number>;
  revisions: Profile['revisions'];
}

export type ProgressEvent =
  | { type: 'check-mission'; key: string; sourceRevision: number }
  | { type: 'pass-practice'; slug: string; sourceRevision: number; assisted: boolean }
  | { type: 'complete-review'; slug: string; sourceRevision: number }
  | { type: 'start-boss'; levelId: LevelId; sourceRevision: number; now: number }
  | { type: 'save-attempt'; attempt: BossAttempt; sourceRevision: number }
  | { type: 'submit-boss'; attemptId: string; sourceRevision: number; runId: string; quizCorrect: number; programsOk: boolean[]; complexityOk: boolean[] }
  | { type: 'confirm-explanation'; attemptId: string; challengeId: string; sourceRevision: number }
  | { type: 'note-miss'; levelId: LevelId; kind: MissKind; slug?: string; note: string; sourceRevision: number }
  | { type: 'clear-practice-miss'; slug: string; sourceRevision: number }
  | { type: 'browse' }
  | { type: 'save-draft'; slug: string; editor: EditorState; sourceRevision: number }
