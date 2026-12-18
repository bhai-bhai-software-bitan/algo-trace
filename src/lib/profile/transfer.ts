import { summary } from '@/lib/mastery/progress';
import type { Profile } from '@/types/mastery';

const MAX_BYTES = 16 * 1024 * 1024;

export interface SaveFile {
  format: 'algotrace-save';
  schemaVersion: 1;
  curriculumVersion: 1;
  exportedAt: string;
  profile: Profile;
}

export interface SavePreview {
  profile: Profile;
  exportedAt: string;
  mastered: string[];
}

export function encodeSave(profile: Profile, exportedAt: string): string {
  const file: SaveFile = { format: 'algotrace-save', schemaVersion: 1, curriculumVersion: 1, exportedAt, profile };
  const text = JSON.stringify(file);
  if (new TextEncoder().encode(text).byteLength > MAX_BYTES) throw new Error('Save is larger than 16 MiB.');
  return text;
}

export function previewSave(text: string): SavePreview {
  if (new TextEncoder().encode(text).byteLength > MAX_BYTES) throw new Error('Save is larger than 16 MiB.');
  const parsed = JSON.parse(text) as SaveFile;
  if (parsed.format !== 'algotrace-save' || parsed.schemaVersion !== 1 || parsed.curriculumVersion !== 1) {
    throw new Error('Unsupported save version.');
  }
  if (!parsed.profile || parsed.profile.schemaVersion !== 1) throw new Error('Malformed save.');
  parsed.profile.practice = Object.fromEntries(Object.entries(parsed.profile.practice ?? {}).map(([slug, record]) => [slug, { ...record, needsReview: true }]));
  return { profile: parsed.profile, exportedAt: parsed.exportedAt, mastered: summary(parsed.profile).mastered };
}
