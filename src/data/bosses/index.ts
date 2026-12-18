import type { LevelId } from '@/types/mastery';
import { variantsFor } from '@/data/bosses/catalog';

export function bossesFor(id: LevelId) {
  return variantsFor(id);
}
