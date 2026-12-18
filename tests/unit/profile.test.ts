import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { migrateLegacy } from '@/lib/profile/legacy';
import { encodeSave, previewSave } from '@/lib/profile/transfer';
import { readActive, replaceProfile } from '@/lib/profile/store';
import { emptyProfile, summary } from '@/lib/mastery/progress';

describe('profile transfer', () => {
  beforeEach(async () => {
    const databases = await indexedDB.databases?.() ?? [];
    await Promise.all(databases.map((database) => new Promise<void>((resolve) => {
      if (!database.name) return resolve();
      const request = indexedDB.deleteDatabase(database.name);
      request.onsuccess = () => resolve();
      request.onerror = () => resolve();
    })));
  });

  it('round-trips a partial final and ignores old checks as mastery', () => {
    const partialFinal = emptyProfile();
    partialFinal.active = {
      id: '12-1', levelId: '12', variantId: '12-a', status: 'open', quizOrder: ['12-q1'], answers: { '12-q1': 0 },
      drafts: [{ challengeId: 'mixed-pair', editor: { text: 'function mixedPair(){', selectionStart: 4, selectionEnd: 6 }, time: '', space: '', justification: '', confirmed: false }],
      sourceRevision: 1, runId: null, misses: [], note: '',
    };
    const timestamp = '2026-12-18T00:00:00.000Z';
    expect(previewSave(encodeSave(partialFinal, timestamp)).profile).toEqual(partialFinal);
    const migrated = migrateLegacy(JSON.stringify({ 'two-sum': { source: null, cases: [{ id: 'c', label: 'c', inputSummary: '[]', args: [], expected: 0 }] } }), JSON.stringify({ '1': true, '31': true }));
    expect(summary(migrated.profile).mastered).toEqual([]);
    expect(migrated.profile.history.map((item) => item.day)).toEqual([1, 31]);
    expect(migrated.profile.practice['two-sum'].customCases).toHaveLength(1);
  });

  it('rejects a stale replacement', async () => {
    const first = emptyProfile();
    const newerProfile = emptyProfile();
    newerProfile.warnings = ['newer'];
    await replaceProfile(previewSave(encodeSave(first, '2026-12-18T00:00:00.000Z')), 0);
    const preview = previewSave(encodeSave(newerProfile, '2026-12-18T00:00:00.000Z'));
    await replaceProfile(preview, 1);
    await expect(replaceProfile(preview, 0)).rejects.toThrow(/changed/i);
    expect((await readActive())?.profile).toEqual(newerProfile);
  });
});
