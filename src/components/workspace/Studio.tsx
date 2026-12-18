"use client";

import Editor from "@/components/workspace/Editor";
import Playback from "@/components/workspace/Playback";
import PracticeReview from "@/components/workspace/PracticeReview";
import { practiceFor } from "@/data/practice";
import { PROBLEMS } from "@/data/problems";
import { runCases } from "@/lib/engine/runner";
import { matches } from "@/lib/mastery/compare";
import { useProfile } from "@/lib/profile/use-profile";
import type { Activity } from "@/types/mastery";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function Studio({
  activity,
  blind = false,
}: {
  activity: Activity;
  blind?: boolean;
}) {
  const slug = activity.slug ?? "";
  const problem = PROBLEMS.find((entry) => entry.slug === slug);
  const spec = problem ? practiceFor(problem.slug) : null;
  const profileApi = useProfile();
  const saved = profileApi.profile.practice[slug];
  const [text, setText] = useState<string | null>(null);
  const [selectionStart, setSelectionStart] = useState(
    saved?.draft?.selectionStart ?? 0,
  );
  const [selectionEnd, setSelectionEnd] = useState(
    saved?.draft?.selectionEnd ?? 0,
  );
  const shown =
    text ??
    saved?.draft?.text ??
    (problem ? `function ${problem.functionName}() {\n\n}\n` : "");
  const [output, setOutput] = useState("");
  const [passed, setPassed] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [frames, setFrames] = useState<
    Awaited<ReturnType<typeof runCases>>["cases"][number]["timeline"]
  >([]);
  const cases = useMemo(() => spec?.requiredCases ?? [], [spec]);

  async function run(mode: "grade" | "trace") {
    if (!problem || !spec) return;
    const result = await runCases(
      {
        id: crypto.randomUUID(),
        source: shown,
        functionName: problem.functionName,
        cases: cases.map((testCase) => ({
          id: testCase.id,
          args: testCase.args,
        })),
        mode,
        tracked: problem.trackedVariables,
      },
      new AbortController().signal,
    );
    const ok = result.cases.every((item, index) =>
      matches(spec.rule, cases[index].args, cases[index].expected, item.value),
    );
    setPassed(ok);
    setOutput(
      result.cases
        .map((item) => item.error?.message ?? JSON.stringify(item.value))
        .join("\n"),
    );
    setFrames(result.cases[0]?.timeline ?? []);
    if (ok && mode === "grade")
      profileApi.dispatch({
        type: "pass-practice",
        slug,
        sourceRevision: profileApi.revision,
        assisted: false,
      });
  }

  if (!problem || !spec)
    return <p className="p-6">Choose a practice problem from the journey.</p>;
  return (
    <main className="mx-auto grid max-w-6xl gap-6 bg-[#f5f3ec] px-4 py-6 text-stone-900 md:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/" className="text-sm font-semibold text-[#b53d18]">
            Back to Expedition
          </Link>
          {!blind && (
            <Link
              href={`/trace/${problem.slug}/`}
              className="text-sm font-semibold text-stone-700 underline"
            >
              Watch the code trace
            </Link>
          )}
        </div>
        <p className="text-sm text-stone-600">Level {activity.levelId}</p>
        <h1 className="font-serif text-3xl">
          {blind ? "Challenge" : problem.title}
        </h1>
        <p className="leading-7">{problem.description}</p>
        {!blind && <p className="text-sm text-stone-600">{spec.constraints}</p>}
        <ul className="space-y-2 text-sm">
          {cases.slice(0, 2).map((testCase) => (
            <li key={testCase.id} className="rounded-lg bg-white p-3 font-mono">
              {testCase.inputSummary} → {JSON.stringify(testCase.expected)}
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-4">
        <Editor
          value={{ text: shown, selectionStart, selectionEnd }}
          onChange={(value) => {
            setText(value.text);
            setSelectionStart(value.selectionStart);
            setSelectionEnd(value.selectionEnd);
            setPassed(false);
            profileApi.dispatch({
              type: "save-draft",
              slug,
              editor: value,
              sourceRevision: profileApi.revision,
            });
          }}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 rounded-lg border border-stone-400 px-4 py-2 text-sm font-semibold"
            onClick={() => run("grade")}
          >
            Run examples
          </button>
          <button
            type="button"
            className="min-h-11 rounded-lg bg-[#b53d18] px-4 py-2 text-sm font-semibold text-white"
            onClick={() => run("grade")}
          >
            Check solution
          </button>
        </div>
        {output && (
          <pre className="overflow-x-auto rounded-xl bg-stone-900 p-4 text-sm text-stone-100">
            {output}
          </pre>
        )}
        {frames && frames.length > 0 && (
          <Playback frames={frames} matched={passed} />
        )}
        {!blind && (
          <PracticeReview
            explanation={spec.review.explanation}
            disabled={!passed}
            onComplete={() =>
              profileApi.dispatch({
                type: "complete-review",
                slug,
                sourceRevision: profileApi.revision,
              })
            }
          />
        )}
        {!blind && passed && (
          <button
            type="button"
            className="text-sm font-semibold underline"
            onClick={() => setShowReference(true)}
          >
            Show reference solution
          </button>
        )}
        {showReference && (
          <pre className="overflow-x-auto rounded-xl bg-white p-4 text-sm">
            {problem.code}
          </pre>
        )}
      </section>
    </main>
  );
}
