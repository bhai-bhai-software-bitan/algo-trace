'use client';

import type { LevelId } from '@/types/mastery';
import { LEVELS } from '@/data/curriculum';

export default function Trail({ selected, onSelect, mastered, unlocked }: { selected: LevelId; onSelect: (id: LevelId) => void; mastered: LevelId[]; unlocked: LevelId[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {LEVELS.map((level) => {
        const state = mastered.includes(level.id) ? 'Mastered' : level.id === selected ? 'Current' : unlocked.includes(level.id) ? 'Open' : 'Locked';
        return (
          <li key={level.id}>
            <button type="button" onClick={() => onSelect(level.id)} className={`min-h-16 w-full rounded-2xl border px-4 py-3 text-left ${level.id === selected ? 'border-amber-300 bg-amber-200 text-stone-950' : 'border-teal-900 bg-teal-950 text-teal-50'}`}>
              <span className="block text-xs uppercase">{state}</span>
              <span className="font-semibold">{level.id} {level.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
