'use client';

import { useState } from 'react';
import { useProfile } from '@/lib/profile/use-profile';

export default function SaveLoad() {
  const profileApi = useProfile();
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  function download() {
    const text = profileApi.exportText();
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `algotrace-save-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  return (
    <section className="space-y-3 rounded-2xl border border-teal-800 p-4">
      <h2 className="text-xl font-semibold">Save / Load</h2>
      <p className="text-sm text-teal-100">This file contains your code and progress. Importing replaces this browser profile after you confirm.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={!profileApi.ready} onClick={download} className="min-h-11 rounded-lg bg-amber-300 px-4 py-2 font-semibold text-stone-950 disabled:bg-stone-500">Export save</button>
        <button type="button" onClick={() => profileApi.undo().catch((reason) => setError(String(reason)))} className="min-h-11 rounded-lg border border-teal-600 px-4 py-2">Undo import</button>
      </div>
      <input aria-label="Import save" type="file" accept="application/json" onChange={async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setPreview(await file.text());
      }} />
      {preview && <button type="button" className="min-h-11 rounded-lg bg-white px-4 py-2 font-semibold text-stone-950" onClick={() => profileApi.replace(preview).then(() => setPreview('')).catch((reason) => setError(reason instanceof Error ? reason.message : 'Import failed.'))}>Replace with imported save</button>}
      {error && <p className="text-amber-200">{error}</p>}
    </section>
  );
}
