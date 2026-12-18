"use client";

import { LEVELS } from "@/data/curriculum";
import type { LevelId } from "@/types/mastery";

export default function Trail({
  selected,
  onSelect,
  mastered,
  unlocked,
  startLabel,
  onStart,
}: {
  selected: LevelId;
  onSelect: (id: LevelId) => void;
  mastered: LevelId[];
  unlocked: LevelId[];
  startLabel?: string;
  onStart?: () => void;
}) {
  return (
    <ol className="grid gap-2">
      {LEVELS.map((level) => {
        const state = mastered.includes(level.id)
          ? "Mastered"
          : level.id === selected
            ? "Current"
            : unlocked.includes(level.id)
              ? "Open"
              : "Locked";
        const current = level.id === selected;
        return (
          <li
            key={level.id}
            className={current ? "order-first lg:order-none" : undefined}
          >
            <div
              className={`rounded-2xl border px-4 py-3 ${current ? "border-amber-300 bg-amber-200 text-stone-950" : "border-teal-900 bg-teal-950 text-teal-50"}`}
            >
              <button
                type="button"
                onClick={() => onSelect(level.id)}
                className="min-h-11 w-full text-left"
              >
                <span className="block text-xs font-semibold">{state}</span>
                <span className="font-semibold">
                  Level {level.id} · {level.title}
                </span>
              </button>
              {current && startLabel && onStart && (
                <button
                  type="button"
                  onClick={onStart}
                  className={`mt-3 min-h-11 rounded-xl bg-stone-950 px-4 py-2 text-sm font-semibold text-amber-200 lg:hidden ${startLabel.startsWith("Start") ? "start-breathe" : ""}`}
                >
                  {startLabel}
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
