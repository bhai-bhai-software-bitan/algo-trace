import { LEVELS, missionKey } from '@/data/curriculum';
import { bossesFor } from '@/data/bosses';
import type { Activity, BossAttempt, LevelId, Profile, ProgressEvent, Report, Summary } from '@/types/mastery';

const blank = (): Profile['practice'][string] => ({
  slug: '',
  draft: null,
  passingSource: null,
  customCases: [],
  selectedCaseId: null,
  reviewed: false,
  needsReview: true,
  pausedStep: null,
  hintOpen: false,
});

export function emptyProfile(): Profile {
  return {
    schemaVersion: 1,
    curriculumVersion: 1,
    missions: {},
    history: [],
    practice: {},
    attempts: [],
    active: null,
    revisions: [],
    finalSlots: null,
    cursor: null,
    legacyMigrated: false,
    warnings: [],
  };
}

function clone(profile: Profile): Profile {
  return structuredClone(profile);
}

function lessonsReady(profile: Profile, id: LevelId): boolean {
  return Boolean(profile.missions[missionKey(id, 'lesson', 'lesson')] && profile.missions[missionKey(id, 'walkthrough', 'walkthrough')]);
}

function practiceReady(profile: Profile, slug: string): boolean {
  const record = profile.practice[slug];
  return Boolean(record?.passingSource && record.reviewed);
}

export function canStartBoss(profile: Profile, id: LevelId): boolean {
  const level = LEVELS.find((item) => item.id === id);
  if (!level || !summary(profile).unlocked.includes(id) || !lessonsReady(profile, id)) return false;
  if (id === '12') return (profile.finalSlots ?? []).every((slug) => practiceReady(profile, slug));
  return level.required.every((slug) => practiceReady(profile, slug));
}

function passed(profile: Profile, id: LevelId): boolean {
  return profile.attempts.some((attempt) => attempt.levelId === id && attempt.status === 'passed');
}

export function summary(profile: Profile): Summary {
  const mastered = LEVELS.map((level) => level.id).filter((id) => passed(profile, id));
  const unlocked = LEVELS.filter((level, index) => index === 0 || mastered.includes(LEVELS[index - 1].id)).map((level) => level.id);
  const lessonXp = Object.keys(profile.missions).length * 10;
  const practiceXp = Object.values(profile.practice).filter((record) => record.passingSource && record.reviewed).length * 25;
  const bossXp = mastered.length * 100;
  return { unlocked, mastered, xp: lessonXp + practiceXp + bossXp, worldComplete: mastered.includes('12') };
}

function chooseVariant(profile: Profile, id: LevelId) {
  const variants = bossesFor(id);
  const used = new Set(profile.attempts.filter((attempt) => attempt.levelId === id).map((attempt) => attempt.variantId));
  return variants.find((variant) => !used.has(variant.id)) ?? variants[profile.attempts.filter((attempt) => attempt.levelId === id).length % variants.length];
}

function attemptFrom(profile: Profile, id: LevelId, now: number): BossAttempt {
  const variant = chooseVariant(profile, id);
  return {
    id: `${id}-${now}`,
    levelId: id,
    variantId: variant.id,
    status: 'open',
    quizOrder: variant.quiz.map((item) => item.id),
    answers: {},
    drafts: variant.problems.map((problem) => ({
      challengeId: problem.id,
      editor: { text: `${problem.signature} {\n\n}\n`, selectionStart: problem.signature.length + 3, selectionEnd: problem.signature.length + 3 },
      time: '',
      space: '',
      justification: '',
      confirmed: false,
    })),
    sourceRevision: 0,
    runId: null,
    misses: [],
    note: '',
  };
}

export function transition(profile: Profile, event: ProgressEvent): Profile {
  if (event.type === 'browse') return profile;
  const next = clone(profile);
  if (event.type === 'check-mission') {
    if (!next.missions[event.key]) next.missions[event.key] = true;
    return next;
  }
  if (event.type === 'pass-practice') {
    if (event.assisted) return profile;
    const current = next.practice[event.slug] ?? { ...blank(), slug: event.slug };
    current.passingSource = current.passingSource ?? 'passed';
    next.practice[event.slug] = current;
    return next;
  }
  if (event.type === 'complete-review') {
    const current = next.practice[event.slug];
    if (!current?.passingSource || current.reviewed) return current?.reviewed ? profile : next;
    current.reviewed = true;
    current.needsReview = false;
    return next;
  }
  if (event.type === 'save-draft') {
    const current = next.practice[event.slug] ?? { ...blank(), slug: event.slug };
    current.draft = event.editor;
    current.needsReview = true;
    next.practice[event.slug] = current;
    return next;
  }
  if (event.type === 'start-boss') {
    if (!canStartBoss(next, event.levelId) || next.active) return profile;
    if (event.levelId === '12' && !next.finalSlots) {
      const misses = next.revisions.filter((item) => item.open).map((item) => item.slug).filter((slug): slug is string => Boolean(slug));
      const history = next.revisions.map((item) => item.slug).filter((slug): slug is string => Boolean(slug));
      const done = Object.entries(next.practice).filter(([, record]) => record.reviewed).map(([slug]) => slug);
      const pool = [...new Set([...misses, ...history, ...done])];
      next.finalSlots = [pool[0] ?? 'two-sum', pool.find((slug) => slug !== (pool[0] ?? 'two-sum')) ?? 'house-robber'];
    }
    next.active = attemptFrom(next, event.levelId, event.now);
    return next;
  }
  if (event.type === 'save-attempt') {
    if (next.active?.id !== event.attempt.id) return profile;
    next.active = event.attempt;
    return next;
  }
  if (event.type === 'submit-boss') {
    const active = next.active;
    if (!active || active.id !== event.attemptId || (active.runId && active.runId !== event.runId)) return profile;
    const ok = event.quizCorrect >= 2 && event.programsOk.every(Boolean) && event.complexityOk.every(Boolean);
    active.status = ok ? 'self-review' : 'failed';
    active.runId = event.runId;
    if (!ok) {
      next.attempts.push(active);
      next.active = null;
    }
    return next;
  }
  if (event.type === 'confirm-explanation') {
    const active = next.active;
    if (!active || active.id !== event.attemptId || active.status !== 'self-review') return profile;
    const draft = active.drafts.find((item) => item.challengeId === event.challengeId);
    if (!draft || draft.confirmed) return profile;
    draft.confirmed = true;
    if (active.drafts.every((item) => item.confirmed)) {
      active.status = 'passed';
      next.attempts.push(active);
      next.revisions = next.revisions.map((item) => item.levelId === active.levelId ? { ...item, open: false } : item);
      next.active = null;
    }
    return next;
  }
  if (event.type === 'note-miss') {
    next.revisions.push({ id: `${event.levelId}-${next.revisions.length}`, levelId: event.levelId, kind: event.kind, slug: event.slug, note: event.note, open: true });
    return next;
  }
  if (event.type === 'clear-practice-miss') {
    next.revisions = next.revisions.map((item) => item.slug === event.slug ? { ...item, open: false } : item);
    return next;
  }
  return profile;
}

export function nextActivity(profile: Profile): Activity {
  if (profile.active) return { levelId: profile.active.levelId, mission: profile.active.id, kind: 'boss' };
  for (const level of LEVELS) {
    if (!summary(profile).unlocked.includes(level.id) || passed(profile, level.id)) continue;
    if (!profile.missions[missionKey(level.id, 'lesson', 'lesson')]) return { levelId: level.id, mission: missionKey(level.id, 'lesson', 'lesson'), kind: 'lesson' };
    if (!profile.missions[missionKey(level.id, 'walkthrough', 'walkthrough')]) return { levelId: level.id, mission: missionKey(level.id, 'walkthrough', 'walkthrough'), kind: 'walkthrough' };
    const required = level.id === '12' ? (profile.finalSlots ?? []) : level.required;
    const slug = required.find((item) => !practiceReady(profile, item));
    if (slug) return { levelId: level.id, mission: missionKey(level.id, 'practice', slug), kind: 'practice', slug };
    return { levelId: level.id, mission: missionKey(level.id, 'boss', 'boss'), kind: 'boss' };
  }
  return { levelId: '12', mission: missionKey('12', 'review', 'done'), kind: 'review' as Activity['kind'] };
}

export function report(profile: Profile): Report {
  const misses = { pattern: 0, bug: 0, complexity: 0 };
  for (const item of profile.revisions) misses[item.kind] += 1;
  return { attempts: profile.attempts.length, firstPasses: summary(profile).mastered, misses, revisions: profile.revisions };
}
