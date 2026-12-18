import { readRecord, swapRecords } from '@/lib/profile/database';
import { previewSave, type SavePreview } from '@/lib/profile/transfer';
import type { Profile } from '@/types/mastery';

export async function readActive(): Promise<{ profile: Profile; revision: number } | null> {
  return readRecord<Profile>('active');
}

export async function replaceProfile(preview: SavePreview, expectedRevision: number): Promise<void> {
  const current = await readActive();
  const revision = current?.revision ?? 0;
  if (revision !== expectedRevision) throw new Error('The profile changed in another tab.');
  await swapRecords(
    { profile: preview.profile, revision: revision + 1 },
    current ? { profile: current.profile, revision: current.revision } : null,
  );
}

export async function undoImport(expectedRevision: number): Promise<void> {
  const current = await readActive();
  const backup = await readRecord<Profile>('backup');
  if (!current || !backup || current.revision !== expectedRevision) throw new Error('The profile changed in another tab.');
  await swapRecords({ profile: backup.profile, revision: current.revision + 1 }, { profile: current.profile, revision: current.revision });
}

export { previewSave };
