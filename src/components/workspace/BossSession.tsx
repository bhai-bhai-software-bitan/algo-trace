'use client';

import Link from 'next/link';
import { useState } from 'react';
import { bossesFor } from '@/data/bosses';
import { canStartBoss } from '@/lib/mastery/progress';
import { matches } from '@/lib/mastery/compare';
import { runCases } from '@/lib/engine/runner';
import { useProfile } from '@/lib/profile/use-profile';
import type { LevelId } from '@/types/mastery';

export default function BossSession({ id }: { id: LevelId }) {
  const profileApi = useProfile();
  const allowed = canStartBoss(profileApi.profile, id);
  const attempt = profileApi.profile.active?.levelId === id ? profileApi.profile.active : null;
  const variant = bossesFor(id).find((item) => item.id === attempt?.variantId) ?? bossesFor(id)[0];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [time, setTime] = useState<Record<string, string>>({});
  const [space, setSpace] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  if (!allowed || !variant) {
    const previous = String(Math.max(0, Number(id) - 1)).padStart(2, '0');
    return <main className="mx-auto max-w-3xl p-6"><p>Finish level {previous} before this challenge.</p><Link href="/" className="font-semibold underline">Back to Expedition</Link></main>;
  }
  async function submit() {
    if (!attempt) return;
    const programsOk: boolean[] = [];
    const complexityOk: boolean[] = [];
    for (const problem of variant.problems) {
      const result = await runCases({ id: attempt.id, source: drafts[problem.id] ?? '', functionName: problem.functionName, cases: problem.cases.map((item) => ({ id: item.id, args: item.args })), mode: 'grade' }, new AbortController().signal);
      programsOk.push(result.cases.every((item, index) => matches(problem.rule, problem.cases[index].args, problem.cases[index].expected, item.value)));
      complexityOk.push(time[problem.id] === problem.time && space[problem.id] === problem.space);
    }
    const quizCorrect = variant.quiz.filter((item) => answers[item.id] === item.answer).length;
    profileApi.dispatch({ type: 'submit-boss', attemptId: attempt.id, sourceRevision: profileApi.revision, runId: 'boss-run', quizCorrect, programsOk, complexityOk });
    setMessage(quizCorrect >= 2 && programsOk.every(Boolean) && complexityOk.every(Boolean) ? 'Automated checks passed. Confirm each explanation.' : 'Not yet. Retry after the suggested practice.');
  }
  return (
    <main className="mx-auto max-w-3xl space-y-6 bg-[#f5f3ec] px-4 py-6 text-stone-900">
      <h1 className="font-serif text-4xl">Boss challenge {id}</h1>
      {!attempt && <button type="button" className="min-h-11 rounded-lg bg-stone-900 px-4 py-2 font-semibold text-white" onClick={() => profileApi.dispatch({ type: 'start-boss', levelId: id, sourceRevision: profileApi.revision, now: Date.now() })}>Start boss challenge</button>}
      {attempt && variant.quiz.map((item) => (
        <fieldset key={item.id} className="space-y-2 rounded-xl bg-white p-4">
          <legend className="font-semibold">{item.prompt}</legend>
          {item.choices.map((choice, index) => <label key={choice} className="block"><input type="radio" name={item.id} onChange={() => setAnswers({ ...answers, [item.id]: index })} /> {choice}</label>)}
        </fieldset>
      ))}
      {attempt && variant.problems.map((problem) => (
        <section key={problem.id} className="space-y-3">
          <h2 className="text-2xl font-semibold">{problem.title}</h2>
          <p>{problem.prompt}</p>
          <textarea aria-label="JavaScript" value={drafts[problem.id] ?? `${problem.signature} {\n\n}\n`} onChange={(event) => setDrafts({ ...drafts, [problem.id]: event.target.value })} className="min-h-48 w-full rounded-xl border p-3 font-mono" />
          <label className="block text-sm">Time <input aria-label={`${problem.title} time`} value={time[problem.id] ?? ''} onChange={(event) => setTime({ ...time, [problem.id]: event.target.value })} className="ml-2 rounded border px-2 py-1" /></label>
          <label className="block text-sm">Space <input aria-label={`${problem.title} space`} value={space[problem.id] ?? ''} onChange={(event) => setSpace({ ...space, [problem.id]: event.target.value })} className="ml-2 rounded border px-2 py-1" /></label>
          <textarea aria-label={`${problem.title} explanation`} value={notes[problem.id] ?? ''} onChange={(event) => setNotes({ ...notes, [problem.id]: event.target.value })} className="min-h-24 w-full rounded-xl border p-3" />
        </section>
      ))}
      {attempt && attempt.status === 'open' && <button type="button" onClick={submit} className="min-h-11 rounded-lg bg-[#b53d18] px-4 py-2 font-semibold text-white">Submit</button>}
      {attempt?.status === 'self-review' && variant.problems.map((problem) => (
        <article key={problem.id} className="rounded-xl bg-white p-4">
          <p className="font-semibold">Self-reviewed</p>
          <ul className="list-disc pl-5">{problem.rubric.map((item) => <li key={item}>{item}</li>)}</ul>
          <button type="button" className="mt-3 underline" onClick={() => profileApi.dispatch({ type: 'confirm-explanation', attemptId: attempt.id, challengeId: problem.id, sourceRevision: profileApi.revision })}>Confirm explanation</button>
        </article>
      ))}
      {message && <p>{message}</p>}
    </main>
  );
}
