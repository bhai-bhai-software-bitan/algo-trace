export default function PracticeReview({ explanation, disabled, onComplete }: { explanation: string; disabled: boolean; onComplete: () => void }) {
  return (
    <section className="space-y-3 rounded-xl border border-stone-300 bg-stone-50 p-4">
      <h2 className="text-lg font-semibold">Review</h2>
      <p className="text-sm leading-6 text-stone-700">{explanation}</p>
      <button type="button" disabled={disabled} onClick={onComplete} className="min-h-11 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white disabled:bg-stone-300">
        Complete review
      </button>
    </section>
  );
}
