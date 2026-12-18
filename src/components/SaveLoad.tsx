"use client";

import { useProfile } from "@/lib/profile/use-profile";
import { useRef, useState } from "react";

export default function SaveLoad() {
  const profileApi = useProfile();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  function download() {
    const text = profileApi.exportText();
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `algotrace-save-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 items-center rounded-lg border border-teal-700 px-3 text-sm font-semibold text-teal-50"
        onClick={() => dialogRef.current?.showModal()}
      >
        Save
      </button>
      <dialog
        ref={dialogRef}
        className="w-[min(32rem,calc(100vw-2rem))] rounded-2xl border border-teal-800 bg-[#10211f] p-0 text-teal-50 backdrop:bg-stone-950/70"
        onClose={() => {
          setPreview("");
          setError("");
        }}
      >
        <form method="dialog" className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl font-semibold">Save or load</h2>
            <button
              type="submit"
              className="min-h-11 rounded-lg px-3 text-sm font-semibold text-teal-100"
              aria-label="Close save dialog"
            >
              Close
            </button>
          </div>
          <p className="text-sm leading-6 text-teal-100">
            This file contains your code and progress. Importing replaces the
            profile on this browser after you confirm.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!profileApi.ready}
              onClick={download}
              className="min-h-11 rounded-lg bg-amber-300 px-4 py-2 font-semibold text-stone-950 disabled:bg-stone-500"
            >
              Export save
            </button>
            <button
              type="button"
              onClick={() =>
                profileApi.undo().catch((reason) => setError(String(reason)))
              }
              className="min-h-11 rounded-lg border border-teal-600 px-4 py-2"
            >
              Undo import
            </button>
          </div>
          <label className="block text-sm font-semibold">
            Choose a save file
            <input
              aria-label="Import save"
              type="file"
              accept="application/json"
              className="mt-2 block w-full text-sm"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setPreview(await file.text());
              }}
            />
          </label>
          {preview && (
            <button
              type="button"
              className="min-h-11 rounded-lg bg-white px-4 py-2 font-semibold text-stone-950"
              onClick={() =>
                profileApi
                  .replace(preview)
                  .then(() => {
                    setPreview("");
                    dialogRef.current?.close();
                  })
                  .catch((reason) =>
                    setError(
                      reason instanceof Error
                        ? reason.message
                        : "Import failed.",
                    ),
                  )
              }
            >
              Replace with imported save
            </button>
          )}
          {error && <p className="text-sm text-amber-200">{error}</p>}
        </form>
      </dialog>
    </>
  );
}
