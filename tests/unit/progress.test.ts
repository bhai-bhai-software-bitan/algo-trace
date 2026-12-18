import { describe, expect, it } from 'vitest';
import { emptyProfile, summary, transition } from '@/lib/mastery/progress';
import type { Profile, ProgressEvent } from '@/types/mastery';

function ready(profile: Profile): Profile {
  let next = profile;
  const events: ProgressEvent[] = [
    { type: 'check-mission', key: 'coding:00:lesson:lesson', sourceRevision: 1 },
    { type: 'check-mission', key: 'coding:00:walkthrough:walkthrough', sourceRevision: 1 },
    { type: 'pass-practice', slug: 'fizz-buzz', sourceRevision: 1, assisted: false },
    { type: 'complete-review', slug: 'fizz-buzz', sourceRevision: 1 },
    { type: 'pass-practice', slug: 'find-the-child', sourceRevision: 1, assisted: false },
    { type: 'complete-review', slug: 'find-the-child', sourceRevision: 1 },
  ];
  for (const event of events) next = transition(next, event);
  return next;
}

function passBoss(profile: Profile, now: number): Profile {
  let next = transition(profile, { type: 'start-boss', levelId: '00', sourceRevision: 1, now });
  const attempt = next.active!;
  next = transition(next, {
    type: 'submit-boss',
    attemptId: attempt.id,
    sourceRevision: 1,
    runId: 'run-1',
    quizCorrect: 2,
    programsOk: [true],
    complexityOk: [true],
  });
  return transition(next, { type: 'confirm-explanation', attemptId: attempt.id, challengeId: attempt.drafts[0].challengeId, sourceRevision: 1 });
}

describe('mastery cannot be bought', () => {
  it('starts locked and prices the first level', () => {
    const level00Ready = ready(emptyProfile());
    const level00Passed = passBoss(level00Ready, 10);
    const repeatedConfirmation: ProgressEvent = { type: 'confirm-explanation', attemptId: 'missing', challengeId: 'sum-evens', sourceRevision: 1 };
    expect(summary(emptyProfile()).unlocked).toEqual(['00']);
    expect(summary(level00Ready).xp).toBe(70);
    expect(summary(level00Passed).xp).toBe(170);
    expect(summary(level00Passed).unlocked).toEqual(['00', '01']);
    expect(transition(level00Passed, repeatedConfirmation)).toEqual(level00Passed);
  });
});
