'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PROBLEMS } from '@/data/problems';

export default function Library() {
  const [search, setSearch] = useState('');
  const problems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PROBLEMS.filter((problem) => !query || problem.title.toLowerCase().includes(query) || String(problem.leetcode?.number ?? '').includes(query) || (problem.companies ?? []).some((company) => company.toLowerCase().includes(query)));
  }, [search]);
  return (
    <section id="library" className="space-y-4">
      <h2 className="text-2xl font-semibold">Practice library</h2>
        <input type="search" aria-label="Search problems" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, company, or number" className="min-h-11 w-full rounded-xl border border-teal-800 bg-teal-950 px-4 text-teal-50" />
      <div className="grid gap-3 md:grid-cols-2">
        {problems.map((problem) => <Link key={problem.slug} href={`/problems/${problem.slug}/`} className="rounded-xl border border-teal-800 p-4 hover:border-amber-300">{problem.title}</Link>)}
      </div>
    </section>
  );
}
