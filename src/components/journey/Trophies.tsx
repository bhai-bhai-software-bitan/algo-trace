import { summary } from '@/lib/mastery/progress';
import type { Profile } from '@/types/mastery';

export default function Trophies({ profile }: { profile: Profile }) {
  const data = summary(profile);
  return (
    <section className="rounded-2xl border border-teal-800 p-4">
      <h2 className="text-xl font-semibold">Trophies</h2>
      <p>{data.xp} XP · {data.mastered.length} levels mastered</p>
      <ul className="mt-2 flex flex-wrap gap-2">{data.mastered.map((id) => <li key={id} className="rounded-full bg-amber-300 px-3 py-1 text-sm font-semibold text-stone-950">{id}</li>)}</ul>
    </section>
  );
}
