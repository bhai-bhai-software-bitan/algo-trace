import { renderGuideMarkdown } from "@/lib/guide/render";
import { readFileSync } from "node:fs";
import path from "node:path";

const files = [
  { file: "START.md", id: "start", label: "Start here" },
  { file: "README.md", id: "readme", label: "How the month works" },
  { file: "basics.md", id: "basics", label: "Must-know basics" },
  {
    file: "pattern-cheatsheet.md",
    id: "pattern-cheatsheet",
    label: "Pattern cheat sheet",
  },
  {
    file: "session-protocol.md",
    id: "session-protocol",
    label: "Session routine",
  },
  { file: "30-day-plan.md", id: "30-day-plan", label: "Level guide" },
];

export default function GuidePage() {
  const docs = files.map((entry) => ({
    ...entry,
    html: renderGuideMarkdown(
      readFileSync(
        path.join(process.cwd(), "docs/interview-prep", entry.file),
        "utf8",
      ),
    ),
  }));

  return (
    <main className="min-h-screen bg-[#f5f3ec] text-stone-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav
          className="lg:sticky lg:top-20 lg:self-start"
          aria-label="Guide sections"
        >
          <p className="text-sm font-semibold text-[#b53d18]">Knowledge hub</p>
          <ul className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
            {docs.map((doc) => (
              <li key={doc.id} className="shrink-0">
                <a
                  href={`#${doc.id}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-stone-800 lg:rounded-lg lg:px-3"
                >
                  {doc.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 space-y-8">
          <header className="space-y-3">
            <h1 className="font-serif text-4xl tracking-tight">
              Preparation guide
            </h1>
            <p className="max-w-2xl text-base leading-7 text-stone-700">
              The same notes as the repository, rendered for reading. Your
              progress still stays on this device until you export it.
            </p>
          </header>
          {docs.map((doc) => (
            <article
              id={doc.id}
              key={doc.id}
              className="guide-prose scroll-mt-24 rounded-3xl bg-white p-5 sm:p-8"
              dangerouslySetInnerHTML={{ __html: doc.html }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
