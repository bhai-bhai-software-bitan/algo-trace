import { describe, expect, it } from 'vitest';
import { emptyProfile, summary, transition } from '@/lib/mastery/progress';
import type { Profile } from '@/types/mastery';

function reachFinal(profile: Profile): Profile {
  let next = profile;
  next = transition(next, { type: 'check-mission', key: 'coding:12:lesson:lesson', sourceRevision: 1 });
  next = transition(next, { type: 'check-mission', key: 'coding:12:walkthrough:walkthrough', sourceRevision: 1 });
  next = transition(next, { type: 'pass-practice', slug: 'two-sum', sourceRevision: 1, assisted: false });
  next = transition(next, { type: 'complete-review', slug: 'two-sum', sourceRevision: 1 });
  next = transition(next, { type: 'pass-practice', slug: 'house-robber', sourceRevision: 1, assisted: false });
  next = transition(next, { type: 'complete-review', slug: 'house-robber', sourceRevision: 1 });
  next.finalSlots = ['two-sum', 'house-robber'];
  for (const id of ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'] as const) {
    next.attempts.push({
      id: `passed-${id}`, levelId: id, variantId: `${id}-a`, status: 'passed', quizOrder: [], answers: {}, drafts: [], sourceRevision: 1, runId: null, misses: [], note: '',
    });
  }
  return next;
}

describe('final waits for both confirmations', () => {
  it('does not finish the world after one explanation', () => {
    const started = transition(reachFinal(emptyProfile()), { type: 'start-boss', levelId: '12', sourceRevision: 1, now: 20 });
    const attempt = started.active!;
    const submitted = transition(started, {
      type: 'submit-boss', attemptId: attempt.id, sourceRevision: 1, runId: 'final', quizCorrect: 3, programsOk: [true, true], complexityOk: [true, true],
    });
    const finalOneConfirmed = transition(submitted, {
      type: 'confirm-explanation', attemptId: attempt.id, challengeId: attempt.drafts[0].challengeId, sourceRevision: 1,
    });
    expect(summary(finalOneConfirmed).worldComplete).toBe(false);
    const done = transition(finalOneConfirmed, {
      type: 'confirm-explanation', attemptId: attempt.id, challengeId: attempt.drafts[1].challengeId, sourceRevision: 1,
    });
    expect(summary(done).worldComplete).toBe(true);
  });
});
