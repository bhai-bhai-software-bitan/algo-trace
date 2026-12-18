'use client';

import type { TraceSnapshot } from '@/types/problem';

export default function Playback({ frames, matched }: { frames: TraceSnapshot[]; matched: boolean }) {
  const frame = frames.at(-1);
  if (!frame) return null;
  return (
    <div className={`rounded-xl border p-4 ${matched ? 'border-emerald-700 bg-emerald-50' : 'border-red-700 bg-red-50'}`}>
      <p className="font-semibold">{matched ? 'The traced result matches.' : 'The traced result does not match.'}</p>
      <p className="mt-2 font-mono text-sm">Line {frame.line}: {JSON.stringify(frame.returnValue ?? frame.variables)}</p>
    </div>
  );
}
