import { emptyProfile } from '@/lib/mastery/progress';
import { LEGACY_DAYS } from '@/data/legacy-days';
import type { Profile } from '@/types/mastery';
import type { TestCase } from '@/types/problem';

export interface MigrationResult {
  profile: Profile;
  warnings: string[];
}

export function migrateLegacy(practice: string | null, days: string | null): MigrationResult {
  const profile = emptyProfile();
  profile.legacyMigrated = true;
  const warnings: string[] = [];
  if (practice) {
    try {
      const parsed = JSON.parse(practice) as Record<string, { source?: unknown; cases?: unknown }>;
      for (const [slug, record] of Object.entries(parsed)) {
        if (!record || typeof record !== 'object') {
          warnings.push(slug);
          continue;
        }
        const cases = Array.isArray(record.cases) ? record.cases.filter((item): item is TestCase => Boolean(item && typeof item === 'object' && 'id' in item)) : [];
        profile.practice[slug] = {
          slug,
          draft: typeof record.source === 'string' ? { text: record.source, selectionStart: 0, selectionEnd: 0 } : null,
          passingSource: null,
          customCases: cases,
          selectedCaseId: null,
          reviewed: false,
          needsReview: true,
          pausedStep: null,
          hintOpen: false,
        };
      }
    } catch {
      warnings.push('practice');
    }
  }
  if (days) {
    try {
      const parsed = JSON.parse(days) as Record<string, boolean>;
      for (const [day, done] of Object.entries(parsed)) {
        if (!done) continue;
        const slug = LEGACY_DAYS.find((item) => item.day === Number(day))?.primarySlug;
        if (slug) profile.history.push({ day: Number(day), slug, note: 'Checked on the old calendar. This is not a pass.' });
      }
    } catch {
      warnings.push('days');
    }
  }
  profile.warnings = warnings;
  return { profile, warnings };
}
