import { readFileSync } from 'node:fs';
import path from 'node:path';

const files = ['README.md', 'START.md', 'basics.md', 'pattern-cheatsheet.md', 'session-protocol.md', '30-day-plan.md'];

export default function GuidePage() {
  const docs = files.map((file) => ({ file, text: readFileSync(path.join(process.cwd(), 'docs/interview-prep', file), 'utf8') }));
  return (
    <main className="mx-auto max-w-3xl space-y-10 bg-[#f5f3ec] px-4 py-8 text-stone-900">
      <h1 className="font-serif text-4xl">Knowledge hub</h1>
      <p className="leading-7">Read the whole preparation guide here. You do not need the repository. Boss challenges stay locked until their level is ready, and your progress stays on this device until you export it.</p>
      {docs.map((doc) => <article key={doc.file} className="overflow-x-auto rounded-2xl bg-white p-5"><h2 className="mb-4 text-2xl font-semibold">{doc.file.replace('.md', '')}</h2><pre className="whitespace-pre-wrap font-sans text-base leading-7">{doc.text}</pre></article>)}
    </main>
  );
}
