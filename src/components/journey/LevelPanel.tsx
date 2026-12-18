"use client";

import { levelById } from "@/data/curriculum";
import { canStartBoss, nextActivity } from "@/lib/mastery/progress";
import type { LevelId, Profile } from "@/types/mastery";
import { useRouter } from "next/navigation";

export default function LevelPanel({
  id,
  profile,
}: {
  id: LevelId;
  profile: Profile;
}) {
  const level = levelById(id);
  const activity = nextActivity(profile);
  const router = useRouter();
  if (!level) return null;
  const href =
    activity.kind === "boss"
      ? `/levels/${activity.levelId}/boss/`
      : activity.slug
        ? `/problems/${activity.slug}/`
        : `/levels/${activity.levelId}/`;
  const label =
    Object.keys(profile.missions).length === 0
      ? "Start Level 00"
      : "Continue journey";
  return (
    <section className="rounded-3xl bg-teal-950 p-5 text-teal-50">
      <h2 className="text-3xl font-semibold tracking-tight">
        Level {id} · {level.title}
      </h2>
      <p className="mt-3 leading-7">{level.objective}</p>
      <p className="mt-4 text-sm">
        {level.required.length} required missions.{" "}
        {canStartBoss(profile, id)
          ? "Boss open."
          : "Boss locked until the lesson, walkthrough, and required practice are done."}
      </p>
      {activity.levelId === id && (
        <button
          type="button"
          onClick={() => router.push(href)}
          className={`mt-5 min-h-11 rounded-xl bg-amber-300 px-4 py-2 font-semibold text-stone-950 ${label.startsWith("Start") ? "start-breathe" : ""}`}
        >
          {label}
        </button>
      )}
    </section>
  );
}
