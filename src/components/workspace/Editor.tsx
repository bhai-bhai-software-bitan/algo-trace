'use client';

import { useState } from 'react';

export interface EditorState {
  text: string;
  selectionStart: number;
  selectionEnd: number;
}

export default function Editor({ value, onChange }: { value: EditorState; onChange: (value: EditorState) => void }) {
  const [local, setLocal] = useState(value);
  const shown = local.text === value.text ? value : local;
  return (
    <textarea
      aria-label="JavaScript"
      value={shown.text}
      spellCheck={false}
      onChange={(event) => {
        const next = { text: event.target.value, selectionStart: event.target.selectionStart, selectionEnd: event.target.selectionEnd };
        setLocal(next);
        onChange(next);
      }}
      onSelect={(event) => {
        const target = event.currentTarget;
        onChange({ text: target.value, selectionStart: target.selectionStart, selectionEnd: target.selectionEnd });
      }}
      className="min-h-72 w-full rounded-xl border border-stone-300 bg-white p-4 font-mono text-sm text-stone-900"
    />
  );
}
