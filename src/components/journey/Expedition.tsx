"use client";

import LevelPanel from "@/components/journey/LevelPanel";
import Library from "@/components/journey/Library";
import MasteryReport from "@/components/journey/MasteryReport";
import Trail from "@/components/journey/Trail";
import Trophies from "@/components/journey/Trophies";
import SaveLoad from "@/components/SaveLoad";
import { nextActivity, summary } from "@/lib/mastery/progress";
import { useProfile } from "@/lib/profile/use-profile";
import type { LevelId } from "@/types/mastery";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Expedition() {
  const profileApi = useProfile();
  const data = summary(profileApi.profile);
  const activity = nextActivity(profileApi.profile);
  const router = useRouter();
  const [selected, setSelected] = useState<LevelId>("00");
  const startLabel =
    Object.keys(profileApi.profile.missions).length === 0
      ? "Start Level 00"
      : "Continue journey";
  const href =
    activity.kind === "boss"
      ? `/levels/${activity.levelId}/boss/`
      : activity.slug
        ? `/problems/${activity.slug}/`
        : `/levels/${activity.levelId}/`;
  return (
    <div className="bg-[#071816] py-6 text-teal-50 md:py-8">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 md:px-8">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Journey</h1>
          <SaveLoad />
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <Trail
            selected={selected}
            onSelect={setSelected}
            mastered={data.mastered}
            unlocked={data.unlocked}
            startLabel={selected === activity.levelId ? startLabel : undefined}
            onStart={() => router.push(href)}
          />
          <div className="space-y-4">
            <div className="hidden lg:block">
              <LevelPanel id={selected} profile={profileApi.profile} />
            </div>
            <Trophies profile={profileApi.profile} />
            <MasteryReport profile={profileApi.profile} />
          </div>
        </div>
        <Library />
      </div>
    </div>
  );
}
