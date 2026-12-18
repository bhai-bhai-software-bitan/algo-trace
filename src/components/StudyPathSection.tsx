"use client";

import { PROBLEMS } from "@/data/problems";
import {
  STUDY_DAYS,
  STUDY_GOAL,
  STUDY_PHASES,
  STUDY_START,
} from "@/data/study-path";
import {
  getStudyPathServerSnapshot,
  getStudyPathSnapshot,
  isStudyDayDone,
  parseDoneDays,
  setStudyDayDone,
  subscribeStudyPath,
} from "@/lib/study-path-progress";
import type { Difficulty } from "@/types/problem";
import { Route } from "lucide-react";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";

function difficultyClass(difficulty: Difficulty) {
  if (difficulty === "Easy") return "bg-emerald-500/15 text-emerald-400";
  if (difficulty === "Medium") return "bg-amber-500/15 text-amber-400";
  return "bg-rose-500/15 text-rose-400";
}

export default function StudyPathSection() {
  const snapshot = useSyncExternalStore(
    subscribeStudyPath,
    getStudyPathSnapshot,
    getStudyPathServerSnapshot,
  );
  const doneDays = useMemo(() => parseDoneDays(snapshot), [snapshot]);

  const bySlug = useMemo(() => {
    const map = new Map(PROBLEMS.map((problem) => [problem.slug, problem]));
    return map;
  }, []);

  function toggleDay(day: number) {
    setStudyDayDone(day, !isStudyDayDone(day));
  }

  return (
    <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-sm font-extrabold tracking-wider text-indigo-400 uppercase">
            <Route className="h-4 w-4" />
            Pattern path (to 9 Jan)
          </div>
          <p className="max-w-2xl text-sm text-slate-400">
            ~1h/day from {STUDY_START} → {STUDY_GOAL}. Blind solve first, then
            review. Docs live in{" "}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-indigo-300">
              docs/interview-prep/
            </code>
            .
          </p>
        </div>
        <p className="text-xs font-semibold text-slate-500">
          {doneDays.size} / {STUDY_DAYS.length} days checked
        </p>
      </div>

      <div className="space-y-6">
        {STUDY_PHASES.map((phase) => {
          const days = STUDY_DAYS.filter((day) => day.phase === phase.id);
          return (
            <div key={phase.id} className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs font-bold text-indigo-500/80">
                  Phase {phase.id}
                </span>
                <h3 className="text-sm font-bold text-slate-200">
                  {phase.title}{" "}
                  <span className="font-normal text-slate-500">
                    · Days {phase.dayRange}
                  </span>
                </h3>
              </div>

              <ul className="divide-y divide-slate-800/80 overflow-hidden rounded-2xl border border-slate-800">
                {days.map((day) => {
                  const primary = bySlug.get(day.primarySlug);
                  const checked = doneDays.has(day.day);
                  return (
                    <li
                      key={day.day}
                      className="flex flex-col gap-3 bg-slate-950/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <label className="mt-0.5 flex cursor-pointer items-center gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleDay(day.day)}
                            aria-label={`Mark day ${day.day} done`}
                            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-500 focus:ring-indigo-500/40"
                          />
                          <span className="font-mono text-xs font-bold text-slate-500">
                            D{day.day}
                          </span>
                        </label>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span>{day.dateLabel}</span>
                            <span className="text-slate-700">·</span>
                            <span className="font-semibold text-indigo-300/90">
                              {day.pattern}
                            </span>
                          </div>
                          {primary ? (
                            <Link
                              href={`/problems/${primary.slug}`}
                              className="block truncate text-sm font-semibold text-slate-100 hover:text-indigo-300"
                            >
                              {primary.title}
                            </Link>
                          ) : (
                            <span className="text-sm text-rose-400">
                              Missing slug: {day.primarySlug}
                            </span>
                          )}
                          {day.note && (
                            <p className="text-xs text-slate-500">{day.note}</p>
                          )}
                          {(day.optionalSlugs?.length ?? 0) > 0 && (
                            <p className="text-xs text-slate-500">
                              Optional:{" "}
                              {day.optionalSlugs!.map((slug, index) => {
                                const problem = bySlug.get(slug);
                                return (
                                  <span key={slug}>
                                    {index > 0 && ", "}
                                    {problem ? (
                                      <Link
                                        href={`/problems/${slug}`}
                                        className="text-slate-400 underline-offset-2 hover:text-indigo-300 hover:underline"
                                      >
                                        {problem.title}
                                      </Link>
                                    ) : (
                                      slug
                                    )}
                                  </span>
                                );
                              })}
                            </p>
                          )}
                        </div>
                      </div>

                      {primary && (
                        <span
                          className={`w-fit shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${difficultyClass(primary.difficulty)}`}
                        >
                          {primary.difficulty}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
