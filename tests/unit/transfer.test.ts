import { describe, expect, it } from 'vitest';
import { previewSave } from '@/lib/profile/transfer';

describe('transfer validation', () => {
  it('rejects a future schema', () => {
    expect(() => previewSave(JSON.stringify({ format: 'algotrace-save', schemaVersion: 2, curriculumVersion: 1, exportedAt: '', profile: {} }))).toThrow(/version/i);
  });
});
