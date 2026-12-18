"use client";

import { useProfile } from "@/lib/profile/use-profile";
import { X } from "lucide-react";
import { useRef, useState } from "react";

export default function SaveLoad() {
  const profileApi = useProfile();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [fileName, setFileName] = useState("");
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

  async function readSave(file: File | undefined) {
    if (!file) return;
    setFileName(file.name);
    setError("");
    setPreview(await file.text());
  }

  function resetImport() {
    setPreview("");
    setFileName("");
    setError("");
    if (fileRef.current) fileRef.current.value = "";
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
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100vw-2rem))] overflow-auto rounded-2xl border border-teal-800 bg-[#10211f] p-0 text-teal-50 backdrop:bg-stone-950/70"
        onClose={resetImport}
      >
        <form method="dialog" className="space-y-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Save or load</h2>
            <button
              type="submit"
              aria-label="Close save dialog"
              className="m-0 inline-flex size-11 shrink-0 appearance-none items-center justify-center rounded-lg border border-teal-700 p-0 text-teal-50"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-amber-200">Export</h3>
            <p className="text-sm leading-6 text-teal-100">
              Download this browser’s progress, including your drafts.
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
          </section>

          <section className="space-y-3 border-t border-teal-800 pt-5">
            <h3 className="text-sm font-semibold text-amber-200">Import</h3>
            <p className="text-sm leading-6 text-teal-100">
              Choose a save file. Nothing changes until you confirm.
            </p>
            <input
              ref={fileRef}
              aria-label="Import save"
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(event) => readSave(event.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="min-h-11 w-full rounded-xl border border-dashed border-teal-500 px-4 py-3 text-left"
            >
              <span className="block text-sm font-semibold">
                {fileName || "Choose a save file"}
              </span>
              <span className="block text-xs text-teal-200">
                {fileName
                  ? "Tap to choose a different file"
                  : "JSON file from another computer"}
              </span>
            </button>
            {preview && (
              <button
                type="button"
                className="min-h-11 rounded-lg bg-white px-4 py-2 font-semibold text-stone-950"
                onClick={() =>
                  profileApi
                    .replace(preview)
                    .then(() => dialogRef.current?.close())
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
          </section>
          {error && <p className="text-sm text-amber-200">{error}</p>}
        </form>
      </dialog>
    </>
  );
}
