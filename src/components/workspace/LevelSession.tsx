'use client';

import Link from 'next/link';
import { LESSONS } from '@/data/lessons';
import { missionKey } from '@/data/curriculum';
import { levelById } from '@/data/curriculum';
import { useProfile } from '@/lib/profile/use-profile';
import type { LevelId } from '@/types/mastery';

export default function LevelSession({ id }: { id: LevelId }) {
  const level = levelById(id);
  const lesson = LESSONS[id];
  const profileApi = useProfile();
  if (!level) return null;
  return (
    <main className="mx-auto max-w-3xl space-y-6 bg-[#f5f3ec] px-4 py-6 text-stone-900">
      <Link href="/" className="text-sm font-semibold text-[#b53d18]">Back to Expedition</Link>
      <h1 className="font-serif text-4xl">Level {id} · {level.title}</h1>
      <p className="text-lg leading-8">{level.objective}</p>
      <article className="space-y-3 rounded-2xl bg-white p-5">
        <h2 className="text-xl font-semibold">Lesson</h2>
        <p>{lesson.when}</p>
        <p>{lesson.whenNot}</p>
        <p>{lesson.counterexample}</p>
        <pre className="overflow-x-auto rounded-lg bg-stone-100 p-3 text-sm">{lesson.skeleton}</pre>
        <button type="button" className="min-h-11 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white" onClick={() => profileApi.dispatch({ type: 'check-mission', key: missionKey(id, 'lesson', 'lesson'), sourceRevision: profileApi.revision })}>Mark lesson read</button>
      </article>
      <article className="space-y-3 rounded-2xl bg-white p-5">
        <h2 className="text-xl font-semibold">Walkthrough</h2>
        {lesson.steps.map((step) => <p key={step.title}><strong>{step.title}.</strong> {step.body}</p>)}
        <button type="button" className="min-h-11 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white" onClick={() => profileApi.dispatch({ type: 'check-mission', key: missionKey(id, 'walkthrough', 'walkthrough'), sourceRevision: profileApi.revision })}>Mark walkthrough done</button>
      </article>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Practice</h2>
        {level.required.map((slug) => <Link key={slug} className="block min-h-11 rounded-lg border border-stone-300 bg-white px-4 py-3" href={`/problems/${slug}/`}>{slug}</Link>)}
      </section>
    </main>
  );
}
