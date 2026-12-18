'use client';

import { useCallback, useEffect, useState } from 'react';
import { emptyProfile, transition } from '@/lib/mastery/progress';
import { migrateLegacy } from '@/lib/profile/legacy';
import { readActive, replaceProfile } from '@/lib/profile/store';
import { encodeSave, previewSave } from '@/lib/profile/transfer';
import type { Profile, ProgressEvent } from '@/types/mastery';

export interface ProfileSnapshot {
  profile: Profile;
  revision: number;
  ready: boolean;
  status: 'loading' | 'saved' | 'saving' | 'failed';
  warning: string;
}

const serverSnapshot: ProfileSnapshot = { profile: emptyProfile(), revision: 0, ready: false, status: 'loading', warning: '' };

export function useProfile(): ProfileSnapshot & {
  dispatch: (event: ProgressEvent) => void;
  flush: () => Promise<void>;
  replace: (text: string) => Promise<void>;
  undo: () => Promise<void>;
  exportText: () => string;
} {
  const [snapshot, setSnapshot] = useState(serverSnapshot);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const existing = await Promise.race([
          readActive(),
          new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Local profile took too long to open.')), 2000)),
        ]);
        if (cancelled) return;
        if (existing) {
          setSnapshot({ profile: existing.profile, revision: existing.revision, ready: true, status: 'saved', warning: '' });
          return;
        }
        const migrated = migrateLegacy(localStorage.getItem('algotrace.practice.v1'), localStorage.getItem('algotrace.study-path.v1'));
        await replaceProfile({ profile: migrated.profile, exportedAt: new Date().toISOString(), mastered: [] }, 0);
        if (!cancelled) setSnapshot({ profile: migrated.profile, revision: 1, ready: true, status: 'saved', warning: migrated.warnings.join(', ') });
      } catch (error) {
        if (!cancelled) setSnapshot({ ...serverSnapshot, ready: true, status: 'failed', warning: error instanceof Error ? error.message : 'Could not open the local profile.' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (profile: Profile, revision: number) => {
    setSnapshot((current) => ({ ...current, status: 'saving' }));
    try {
      await replaceProfile({ profile, exportedAt: new Date().toISOString(), mastered: [] }, revision);
      setSnapshot({ profile, revision: revision + 1, ready: true, status: 'saved', warning: '' });
    } catch (error) {
      setSnapshot((current) => ({ ...current, profile, status: 'failed', warning: error instanceof Error ? error.message : 'Save failed.' }));
    }
  }, []);

  const dispatch = useCallback((event: ProgressEvent) => {
    setSnapshot((current) => {
      const profile = transition(current.profile, event);
      void persist(profile, current.revision);
      return { ...current, profile, status: 'saving' };
    });
  }, [persist]);

  return {
    ...snapshot,
    dispatch,
    flush: async () => persist(snapshot.profile, snapshot.revision),
    replace: async (text: string) => {
      const preview = previewSave(text);
      await replaceProfile(preview, snapshot.revision);
      setSnapshot({ profile: preview.profile, revision: snapshot.revision + 1, ready: true, status: 'saved', warning: '' });
    },
    undo: async () => {
      const { undoImport } = await import('@/lib/profile/store');
      await undoImport(snapshot.revision);
      const active = await readActive();
      if (active) setSnapshot({ profile: active.profile, revision: active.revision, ready: true, status: 'saved', warning: '' });
    },
    exportText: () => encodeSave(snapshot.profile, new Date().toISOString()),
  };
}
