import { report } from '@/lib/mastery/report';
import type { Profile } from '@/types/mastery';

export default function MasteryReport({ profile }: { profile: Profile }) {
  const data = report(profile);
  return (
    <section className="rounded-2xl border border-teal-800 p-4">
      <h2 className="text-xl font-semibold">Mastery report</h2>
      <p>{data.attempts} attempts · {data.firstPasses.length} first passes</p>
      <p>Misses: {data.misses.pattern} pattern, {data.misses.bug} bug, {data.misses.complexity} complexity.</p>
    </section>
  );
}
