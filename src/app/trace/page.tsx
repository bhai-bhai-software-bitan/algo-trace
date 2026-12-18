import { PROBLEMS } from "@/data/problems";
import Link from "next/link";

export default function TraceIndexPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 text-slate-100 md:px-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Trace</h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-300">
          Step through a reference solution line by line. Practice stays on the
          problem page, with the answer hidden until you ask for it.
        </p>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {PROBLEMS.map((problem) => (
          <li key={problem.slug}>
            <Link
              href={`/trace/${problem.slug}/`}
              className="block min-h-16 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 hover:border-amber-300"
            >
              <span className="block text-xs font-semibold text-slate-400">
                {problem.difficulty}
              </span>
              <span className="font-semibold">{problem.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
