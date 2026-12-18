'use client';

import { useState } from 'react';
import LevelPanel from '@/components/journey/LevelPanel';
import Library from '@/components/journey/Library';
import MasteryReport from '@/components/journey/MasteryReport';
import Trail from '@/components/journey/Trail';
import Trophies from '@/components/journey/Trophies';
import SaveLoad from '@/components/SaveLoad';
import { summary } from '@/lib/mastery/progress';
import { useProfile } from '@/lib/profile/use-profile';
import type { LevelId } from '@/types/mastery';

export default function Expedition() {
  const profileApi = useProfile();
  const data = summary(profileApi.profile);
  const [selected, setSelected] = useState<LevelId>('00');
  return (
    <div className="space-y-8 bg-[#071816] px-4 py-6 text-teal-50">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-2 lg:order-1">
          <Trail selected={selected} onSelect={setSelected} mastered={data.mastered} unlocked={data.unlocked} />
        </div>
        <div className="order-1 space-y-4 lg:order-2">
          <LevelPanel id={selected} profile={profileApi.profile} />
          <Trophies profile={profileApi.profile} />
          <MasteryReport profile={profileApi.profile} />
          <SaveLoad />
        </div>
      </div>
      <div className="mx-auto max-w-6xl"><Library /></div>
    </div>
  );
}
