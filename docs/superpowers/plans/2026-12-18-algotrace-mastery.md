# AlgoTrace Expedition and Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the dated prep list into a self-paced, 13-level Agoda/Grab coding journey that resumes on another computer from a single JSON save.

**Architecture:** Keep the static app. One typed curriculum feeds both the level guide and Expedition; one pure progression engine controls both navigation and grading decisions. Studio sends explicit runs to an isolated interpreter; a transactional browser profile stores evidence, drafts and resume state, never a running interpreter.

**Tech Stack:** Existing pnpm 10.23.0, Next.js 16.5.1 static export, React, TypeScript, Tailwind and Babel; IndexedDB, QuickJS WASM in a dedicated worker, Vitest and Playwright.

**Spec:** [Approved design, 55c09f4](../specs/2026-12-18-algotrace-mastery-design.md) — binding for the level allocation, UI copy, gates and transfer semantics.

## Global Constraints

- “Keep JavaScript and the existing static site.” Preserve `output: "export"`, trailing slashes, Firebase `out/`, the existing 56 problem URLs, search and practice tools.
- “One focused hour is a useful session, never a deadline.” No streaks, calendar gates or mandatory timers. Only competitive programming ships.
- “No login, backend, cloud sync, leaderboard, streak penalties, external AI grader or claim of interview certification.”
- “Never execute learner code as a side effect of loading or rendering a page.” No host evaluation fallback. No automatic execution after import, including restore and undo.
- “No XP for repeated checks, retries or imports.” Only verified progress events unlock levels; local records are not tamper-proof credentials.
- Read `AGENTS.md` and installed `node_modules/next/dist/docs/app/guides/static-exports.md` and `app/getting-started/css.md` before app changes. Never stage `.superpowers/` (private preview state), `.cursor/`, generated output or unrelated edits. No push or deployment.

## Review Focus

1. A late run result after editing, importing or switching tasks must not pass a different draft or overwrite newer work (3, 5, 6).
2. A second tab editing between import preview and confirmation must not lose either session (5, 9).
3. Correct noncanonical answers must pass consistently in the grader and visualizer; incomplete or duplicated results must fail (2, 6).
4. Refresh after automated success but before confirming the second explanation must neither lose the first confirmation nor issue a premature trophy (4, 7, 9).
5. A corrupt legacy entry, oversized file or interrupted replacement must leave prior recoverable work intact (5, 9).

---

## File map and sequence

- **Content (1–2):** `src/data/` owns ordered records, lessons, reviews, challenge variants and cases; `src/lib/mastery/compare.ts` owns answer equivalence. Keep old day data intact until migration is covered.
- **Execution and state (3–5):** `src/lib/engine/` owns sandboxing and instrumentation, `src/lib/mastery/` owns transitions, `src/lib/profile/` owns persistence and transfer. Never import UI from these modules.
- **Surfaces (6–9):** `src/components/workspace/` owns Studio, `src/components/journey/` owns Expedition and `src/components/SaveLoad.tsx` handles transfer. Use existing problem routes, plus `/levels/<id>/` and `/levels/<id>/boss/`, statically enumerated for `00`–`12`. Do not use query parameters to grant credit.
- **Verification (10):** `tests/unit/` checks domain contracts; `tests/e2e/` checks real browser storage, worker assets and navigation. Run tasks in order. Each task ends with a scoped commit after its green check: stage only the files listed for that task, inspect `git diff --cached --check`, then use the given commit message.

### 1. Establish the curriculum and executable content checks

**Files:** Modify `package.json`, `pnpm-lock.yaml`, `src/data/study-path.ts`; create `vitest.config.ts`, `playwright.config.ts`, `src/data/curriculum.ts`, `src/data/lessons.ts`, `src/types/mastery.ts`, `tests/unit/curriculum.test.ts`.

**Interfaces:** Consume `PROBLEMS: ProblemEntry[]` from `src/data/problems/index.ts`. Export `LEVELS: readonly Level[]`, `LESSONS: Record<LevelId, Lesson>` and `levelById(id: string): Level | undefined`. `Level` has `id`, `title`, `objective`, `required: string[]`, `extra: string[]`; use world ID `coding`, two-digit level IDs and stable mission keys `coding:<id>:<kind>:<slug-or-slot>`. Level 12 uses slots `a` and `b`, not new catalog entries.

- [ ] Install test tooling at execution time: `pnpm add -D vitest @playwright/test` and `pnpm exec playwright install chromium`. Set `test` to `vitest run` and `test:e2e` to `playwright test`. Match only `tests/unit/**/*.test.ts` in Vitest; map `@` to `src`. Run Playwright against `tests/e2e/` with a dedicated local server on port 3011 (`pnpm exec next dev -p 3011`); keep port 3010 free.
- [ ] Write `covers the exact approved path`. Use an independently transcribed ordered list of required/extra slugs from the spec; assert the following plus equality to that list:
  ```ts
  const slugs = LEVELS.flatMap(l => [...l.required, ...l.extra]);
  expect(LEVELS.map(l => l.id)).toEqual(Array.from({length: 13}, (_, i) => String(i).padStart(2, '0')));
  expect(slugs).toHaveLength(56);
  expect([...new Set(slugs)].sort()).toEqual(PROBLEMS.map(p => p.slug).sort());
  expect(LEVELS[3].required).toEqual(['longest-substring-without-repeating', 'subarray-product-less-than-k']);
  ```
- [ ] Run `pnpm test tests/unit/curriculum.test.ts`; expect missing curriculum exports.
- [ ] Define the interfaces and all levels. Add one lesson and one dry run per level with recognition cues, a counterexample, a recall skeleton, costs, tricky input and steps. Include all Level 00 fundamentals and Level 11 supplemental topics from the spec. Keep mixed prompts neutral. Re-export the new records from `study-path.ts` alongside legacy exports until task 8.
- [ ] Re-run the test; expect 13 populated levels, no unknown, duplicate or missing slugs. Commit `feat: define the self-paced coding curriculum and test harness`.

### 2. Specify practice grading and author the separate boss bank

**Files:** Create `src/data/practice.ts`, `src/data/bosses/index.ts`, `src/data/bosses/00.ts` through `12.ts`, `src/lib/mastery/compare.ts`, `tests/unit/content.test.ts`, `tests/unit/compare.test.ts`, `tests/fixtures/boss-solutions.ts`; extend `src/types/mastery.ts`. Correct inconsistent cases or contracts only in the affected `src/data/problems/<slug>.ts`.

**Interfaces:** Export `practiceFor(slug: string): PracticeSpec`, `bossesFor(id: LevelId): readonly BossVariant[]`, `matches(rule: AnswerRule, args: unknown[], expected: unknown, actual: unknown): boolean`. A `PracticeSpec` adds a signature, constraints, provenance, required cases, comparator and review to the catalog entry. A `BossVariant` has a stable ID, three keyed quiz items and one or two `Challenge` records, each with prompt, signature, examples, grading cases, answer rule, target time/space choices and explanation rubric.

- [ ] Test `grades equivalent results without dropping multiplicity` and `keeps bosses out of practice`:
  ```ts
  expect(matches('groups', [], [['a','a'],['b']], [['b'],['a','a']])).toBe(true);
  expect(matches('groups', [], [['a','a'],['b']], [['b'],['a']])).toBe(false);
  const variants = LEVELS.flatMap(l => bossesFor(l.id));
  expect(variants).toHaveLength(26);
  expect(variants.flatMap(v => v.problems)).toHaveLength(28);
  ```
- [ ] Run `pnpm test tests/unit/content.test.ts tests/unit/compare.test.ts`; expect unresolved modules.
- [ ] Add plain-language review, JS skeleton, tricky example, costs and reported/adapted labeling to all 56 entries. Combine built-in cases with curated edge cases. Explicitly handle unordered groups, tuples, valid indices, tree diameters, reorganized strings, matrix constraints and valid random-set outputs; use exact structured equality otherwise. Verify original inputs remain intact. Keep user cases out of this collection.
- [ ] Write two original, materially different challenges per skill and two distinct mixed pairs for `12`. Use the spec's level objectives; e.g. for `03`, longest range under a replacement budget versus shortest range covering a required set. Require at least three non-example cases per program, including boundaries and a common wrong approach. Keep answer fixtures and wrong implementations in tests, not the app. Check unique IDs, nonempty rubrics, three questions per variant, public/graded split and distinct prompts.
- [ ] Re-run both tests; expect 56 annotated practices, 26 variants, 28 programs and no registry overlap. Commit `feat: add practice rubrics and independent challenge variants`.

### 3. Isolate grading and tracing before connecting saved code

**Files:** Create `src/lib/engine/{protocol,guest,runner.worker,runner,instrument}.ts`, `tests/unit/runner.test.ts`; modify `package.json`, `pnpm-lock.yaml`. Extract instrumentation from `src/lib/engine/tracer.ts:17–146` without breaking its existing caller until task 6.

**Interfaces:** `instrument(code: string, names: string[]): string`; `runCases(request: RunRequest, signal: AbortSignal): Promise<RunResult>`; `RunRequest` contains a run ID, source, function name, input cases and mode `grade | trace`. Each result carries run and case IDs, a bounded JSON result or typed error and `TraceSnapshot[]` only in trace mode. Expected answers and comparisons stay outside the guest.

- [ ] Write `executes grade independently from trace`, `isolates every case`, `cancels without recording failure` and `checks the complete bank`. Use a fresh VM per input; include these assertions on guest results:
  ```ts
  expect(availability).toEqual(['undefined','undefined','undefined','undefined']); // document, fetch, indexedDB, localStorage
  expect(grade.value).toBe(600); // loop with 600 increments
  expect(trace.error?.kind).toBe('trace-limit');
  expect(afterCancel.error?.kind).toBe('cancelled');
  ```
- [ ] Run `pnpm test tests/unit/runner.test.ts`; expect the runner import to fail.
- [ ] Install `quickjs-emscripten-core` and `@jitl/quickjs-singlefile-browser-release-sync` at matching pinned releases. Initialize the [single-file variant](https://github.com/justjake/quickjs-emscripten) in a worker created only on explicit run. Validate the function contract with `src/lib/scripts/validate.ts`; instrument only traces. Evaluate the recorder and submission inside QuickJS, with no module loader, host callbacks, storage or network bindings. Encode arguments as data. Dispose each runtime, context and handle.
- [ ] Start with 32 MiB heap, 512 KiB stack, 2 seconds per case, 1 MiB output per case and a 500-step trace cap. Terminate a stalled worker from the parent after initialization or case timeout, discard stale run IDs and report cancellation/infrastructure faults separately from wrong answers. No fallback to page JS. Preserve map/set values as displayable entries for tracing.
- [ ] Run the suite against all 56 built-ins and 28 test references plus one intentionally incorrect approach per boss. Expect correct answers accepted, wrong approaches rejected, cancellation and initialization errors recoverable. Commit `feat: isolate JavaScript grading and traced execution`.

### 4. Make mastery a pure, replay-safe state machine

**Files:** Create `src/lib/mastery/{model,progress,assessment,report}.ts`, `tests/unit/{progress,assessment}.test.ts`, `tests/fixtures/profiles.ts`.

**Interfaces:** Export `emptyProfile(): Profile`, `transition(p: Profile, event: ProgressEvent): Profile`, `summary(p: Profile): Summary`, `canStartBoss(p: Profile, id: LevelId): boolean`, `nextActivity(p: Profile): Activity`, `report(p: Profile): Report`. `Profile` holds mission evidence, historical activity, practice records, attempt history, active attempt, revision notes, frozen final slots and resume cursor. Use tagged events carrying immutable activity/attempt IDs and source revision. Consume tasks 1–3 contracts.

- [ ] Test `mastery cannot be bought`, `duplicate confirmation is inert`, `fresh re-solves only`, `final waits for both confirmations` and `rotates exhausted variants`. Build fixtures through the same transition API:
  ```ts
  expect(summary(emptyProfile()).unlocked).toEqual(['00']);
  expect(summary(level00Ready).xp).toBe(70); // 2 × 10 + 2 × 25
  expect(summary(level00Passed).xp).toBe(170);
  expect(summary(level00Passed).unlocked).toEqual(['00','01']);
  expect(transition(level00Passed, repeatedConfirmation)).toEqual(level00Passed);
  expect(summary(finalOneConfirmed).worldComplete).toBe(false);
  ```
- [ ] Run `pnpm test tests/unit/progress.test.ts tests/unit/assessment.test.ts`; expect missing transition API.
- [ ] Derive XP, trophies, unlocks and the first outstanding activity from evidence, not stored totals. Require both lesson checks and passing required practices plus review. Count library completions when eligible; extra drills never gate. Give 10 per required lesson/walkthrough, 25 per unique completed practice, 100 per first boss pass. Browsing and replays never move an active attempt or revoke mastery.
- [ ] Freeze variant, order, answers and drafts at start/resume. Rotate unattempted versions first, then alternate and label repeats. On submit require all quiz responses and nonblank justifications, at least 2/3 correct, all required cases and both complexity targets per program. One shared final quiz. Automated failure closes the attempt; cancellation, stale results and runner faults do not. Automated success moves to `self-review`; allow prose revision only. Require each rubric confirmation before advancement. Persist first-pass history and `pattern | bug | complexity` misses with linked remediation.
- [ ] Clear a practice miss only on a fresh unassisted pass; a boss pass clears its level's assessment misses. Freeze two different prior levels' tasks when first entering `12`, preferring open misses, historical misses then completed tasks, breaking ties by curriculum order. Require fresh blank-signature re-solves and independent review. Test thresholds 1/3 vs 2/3, wrong space, one failing final program, old run IDs, retry, incomplete unlocks and world completion.
- [ ] Re-run both tests; expect green through level 12 including duplicate submissions. Commit `feat: derive mastery and revision from verified attempts`.

### 5. Persist and transfer a complete session

**Files:** Create `src/lib/profile/{database,store,legacy,transfer,validate}.ts`, `src/data/legacy-days.ts`, `tests/unit/{profile,transfer}.test.ts`; modify `package.json`, `pnpm-lock.yaml`. Read `src/lib/scripts/storage.ts` and `src/lib/study-path-progress.ts` as legacy contracts, not active write targets.

**Interfaces:** `migrateLegacy(practice: string | null, days: string | null): MigrationResult`, `encodeSave(p: Profile, exportedAt: string): string`, `previewSave(text: string): SavePreview`, `replaceProfile(preview: SavePreview, expectedRevision: number): Promise<void>`, `undoImport(expectedRevision: number): Promise<void>`, `useProfile(): ProfileSnapshot`, `dispatch(event: ProgressEvent): void`, `flush(): Promise<void>`. Snapshot includes `profile`, `revision`, `status` and warnings. Use a stable neutral server snapshot until loaded.

- [ ] Install `fake-indexeddb` as a dev-only test dependency. Write `migration is idempotent`, `partial final round-trips`, `replacement rolls back` and `stale preview cannot overwrite`:
  ```ts
  expect(previewSave(encodeSave(partialFinal, timestamp)).profile).toEqual(partialFinal);
  expect(summary(migrated.profile).mastered).toEqual([]);
  await expect(replaceProfile(preview, staleRevision)).rejects.toThrow(/changed/i);
  expect((await readActive()).profile).toEqual(newerProfile);
  ```
- [ ] Run `pnpm test tests/unit/profile.test.ts tests/unit/transfer.test.ts`; expect missing storage modules.
- [ ] Implement `readActive(): Promise<ProfileSnapshot>` and revision-checked writes in IndexedDB, database `algotrace`, store `profiles`, keys `active` and `backup`. Write profile and revision in one transaction. Broadcast committed revisions to peers. A clean tab reloads; a dirty stale tab stops writing, offers export/reload and keeps its working copy. Serialize saves; flush on navigation/export. Show saving, saved and failed states, with in-memory export when storage fails.
- [ ] Copy the original 31 day-to-primary slugs before retiring the calendar. Migrate `algotrace.practice.v1` and `algotrace.study-path.v1` exactly once when no active record exists. Keep legacy keys intact; preserve valid records, report malformed entries, record checked days as history only. Never call the runner.
- [ ] Encode `format: "algotrace-save"`, `schemaVersion: 1`, `curriculumVersion: 1`, timestamp and profile. Include incomplete code, prior passing code, custom cases, selection, case ID, mode, activity, hint state, paused step, attempts, quiz order/answers, explanations, confirmations and revision history. Omit backup, unrelated storage and timelines. Validate declared versions, byte size, nested shapes, unique IDs, relationships and legal progress transitions; recompute rewards. Use an explicit alias map for renamed IDs and reject unsupported versions. Start with a 16 MiB transfer bound; apply the same bound before persisting edits, warn before capacity is exhausted, and never truncate a save.
- [ ] Keep previews read-only. Confirm by atomically swapping the active record with the validated candidate and backing up the previous active record. Undo restores that backup with a new revision. Invalidate pending runs and mark imported sources for explicit review before any run. Test malformed JSON, dangling references, forged totals, oversized files, partial legacy corruption, failed transactions, quota errors, undo and imports between pending edits.
- [ ] Re-run both files; expect exact resume without duplicated awards or automatic execution. Commit `feat: add transactional local saves and versioned transfer`.

### 6. Replace the auto-running visualizer with Studio practice

**Files:** Modify `src/components/workspace/ProblemVisualizerClient.tsx`, `src/components/visualizer/{ArrayCartoon,MapCartoon,PrimitivesCartoon}.tsx`, `src/app/problems/[slug]/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`; create `src/components/workspace/{Studio,Editor,Playback,PracticeReview}.tsx`, `tests/e2e/studio.spec.ts`; retire `src/lib/engine/tracer.ts` and `src/lib/scripts/storage.ts` once no callers remain.

**Interfaces:** `Studio({activity}: {activity: Activity})` renders the shared shell. `Editor({value, onChange}: {value: EditorState; onChange: (value: EditorState) => void})` carries text and selection. `Playback({frames, matched}: {frames: TraceSnapshot[]; matched: boolean})` uses the task 2 result. Consume `useProfile`, `dispatch`, `flush`, `runCases` and existing validation utilities.

- [ ] Test `opens without solving` and `a selected case is not practice credit` on `/problems/two-sum/`:
  ```ts
  await expect(page.getByRole('textbox', {name:'JavaScript'})).toHaveValue(/function twoSum/);
  await expect(page.getByRole('button', {name:'Complete review'})).toBeDisabled();
  await expect(page.getByText('const seen', {exact:false})).toHaveCount(0);
  ```
- [ ] Run `pnpm test:e2e tests/e2e/studio.spec.ts`; expect the current editor/solution state to fail.
- [ ] Move the old global header into route-specific layouts. Use the approved paper/rust Studio, slim return breadcrumb, prompt, constraints, examples, editor and results. Provide paste, `.js` import, custom cases, separate hint and explicit review. Preserve invalid draft text independently from last passing source. Never run in render, hydration, upload or on case selection. Cancel on edits or activity changes; check IDs and source revision before credit. Use **Run examples**, **Check solution** and **Complete review** as separate actions.
- [ ] Restore line highlighting, playback, custom case CRUD, variable views and keyboard controls without intercepting editor keys. Require explicit rerun to rebuild a paused trace. Use the same comparator in playback and grading. Confirm a hardcoded first example, failed custom case, edited draft after a run, and a 500-step trace stop cannot change grading incorrectly.
- [ ] Re-run Studio tests; expect no worker on load, usable `.js` entry, no stale credit, preserved solutions and working playback. Commit `feat: make Studio practice explicit and resumable`.

### 7. Connect level missions and blind assessments

**Files:** Create `src/app/levels/[id]/page.tsx`, `src/app/levels/[id]/boss/page.tsx`, `src/components/workspace/{LevelSession,BossSession,SelfReview}.tsx`, `tests/e2e/assessment.spec.ts`, `tests/e2e/fixtures.ts`.

**Interfaces:** `LevelSession({id}: {id: LevelId})`, `BossSession({id}: {id: LevelId})` consume the same `nextActivity`, `canStartBoss`, `transition` and `Studio` contracts. Enumerate `LEVELS` in both `generateStaticParams()` functions; reject unknown IDs. Hydrate into a neutral pending view before reading gates.

- [ ] Test `locked URL is not a shortcut` and `resume is not another attempt`:
  ```ts
  await page.goto('/levels/03/boss/');
  await expect(page.getByText(/finish level 02/i)).toBeVisible();
  await expect(page.getByRole('button', {name:'Submit'})).toHaveCount(0);
  ```
- [ ] Run `pnpm test:e2e tests/e2e/assessment.spec.ts`; expect missing routes.
- [ ] Render lessons, dry runs, mission checks and guided links using the saved activity. Suppress pattern cues until the mixed attempt ends. Start both final re-solves from isolated drafts. Entering the library must never swap in a blind draft. Use a test-only fixture installer in the test process, never an app bypass.
- [ ] Show quiz, public examples, isolated editor, complexity choices and justification for each program. No visible hint, metadata, old solution or trace during a blind attempt. Submit one immutable batch. Display missed criteria and a targeted retry link on failure. On automated success, label explanations **Self-reviewed** and show the rubric, revision and confirmation actions. Test a reload between final confirmations, failed second program, rotated retry, interrupted runner and duplicate confirmation.
- [ ] Re-run assessment tests; expect direct-route parity and no final trophy until confirmation two. Commit `feat: gate level missions and blind challenges on mastery`.

### 8. Build Expedition, reports and the searchable library

**Files:** Modify `src/app/page.tsx`, `src/app/globals.css`, `src/data/study-path.ts`, `src/components/ProblemMeta.tsx`; create `src/components/journey/{Expedition,Trail,LevelPanel,Library,MasteryReport,Trophies}.tsx`, `tests/e2e/journey.spec.ts`. Remove `src/components/StudyPathSection.tsx`, `src/lib/study-path-progress.ts` and legacy calendar exports, retaining the task 5 migration map.

**Interfaces:** `Expedition()` consumes `useProfile()`, `summary`, `report`, `nextActivity` and the task 7 routes. `Trail({selected, onSelect}: {selected: LevelId; onSelect: (id: LevelId) => void})` controls inspection, not saved activity.

- [ ] Test `only intentional continuation changes the cursor` and `search stays available`:
  ```ts
  await expect(page.getByRole('button', {name:'Start Level 00'})).toBeVisible();
  await page.getByRole('searchbox', {name:'Search problems'}).fill('739');
  await expect(page.getByRole('link', {name:/Daily Temperatures/})).toBeVisible();
  ```
- [ ] Run `pnpm test:e2e tests/e2e/journey.spec.ts`; expect absent start action.
- [ ] Build the evergreen mountain SVG, winding path, pale completed marks, amber current marker, locks, accessible level directory, objective/checklist, boss prerequisite copy and one primary action. Use real profile values. Keep selection separate from **Continue journey**. On mobile put the mission first. Provide reduced motion, keyboard focus and text equivalents. Preserve company, category, title, algorithm and number search.
- [ ] Add **Trophies** and **Mastery report** with first wins, attempts, recurrent misses, links to revision activities, final replay and completion. Keep XP off Studio. Test cold start, locked and past nodes, repeat navigation, Level 03's two-mission checkpoint, last-level trophy and non-resetting replay.
- [ ] Re-run journey tests; expect accessible level selection and unchanged resume after search. Commit `feat: replace the date checklist with Expedition`.

### 9. Prove Save / Load on two computers

**Files:** Create `src/components/SaveLoad.tsx`, `tests/e2e/transfer.spec.ts`; modify `src/components/journey/Expedition.tsx` and `src/components/workspace/Studio.tsx`.

**Interfaces:** `SaveLoad()` consumes the task 5 snapshot, flush, export, preview, replace and undo functions. `Continue journey` uses the imported cursor, not the page that initiated import.

- [ ] Test `carries an unfinished boss between independent contexts`. Start a boss, answer one question, select another example, leave invalid code and a nonzero selection. Download the JSON, load it in a new browser context, confirm, reload and resume:
  ```ts
  expect(download.suggestedFilename()).toMatch(/^algotrace-save-\d{4}-\d{2}-\d{2}\.json$/);
  await expect(other.getByRole('textbox', {name:'JavaScript'})).toHaveValue(partialDraft);
  expect(runnerStartsBeforeExplicitRun).toBe(0);
  ```
- [ ] Run `pnpm test:e2e tests/e2e/transfer.spec.ts`; expect missing **Save / Load**.
- [ ] Add keyboard-accessible file picker, export, preview with progress and date, personal-data warning, cancel, explicit replace and undo. Flush pending edits first; recheck the revision on confirmation. Disable destructive operations when safe backup is impossible. Show errors without losing the active profile. Make review of imported text mandatory before explicit execution.
- [ ] Test exact attempt ID, quiz answers, selected example, selection offsets, paused step after rerun, partial final self-review, no automatic execution, restored prior profile after undo and a stale preview after a different tab writes. Re-run transfer tests; expect all pass. Commit `feat: transfer and restore a complete practice session`.

### 10. Publish the self-paced guide and verify the static build

**Files:** Modify `README.md`, `docs/interview-prep/{README,START,30-day-plan,basics,pattern-cheatsheet,session-protocol}.md`, `playwright.config.ts`; create `tests/unit/guide.test.ts`, `tests/e2e/export.spec.ts`.

**Interfaces:** Match the guide's `## NN · Title` sections and required/extra slug lists against `LEVELS`. Serve the actual `out/` directory at `127.0.0.1:3011` with `python3 -m http.server 3011 --bind 127.0.0.1 --directory out` when `TEST_STATIC=1`; use the default dev server otherwise.

- [ ] Write `matches the undated curriculum` and `all public routes resolve`. Assert guide IDs and slug allocation equal task 1, no active `9 Jan` deadline, and HTTP 200 for `/`, every practice link, every level and boss URL. Check no reference code is visible on initial load.
- [ ] Run `pnpm test tests/unit/guide.test.ts`; expect old dates or row mismatches.
- [ ] Replace the calendar at its existing path, update both introductions, document the suggested 5/40/15 routine, JS patterns, blind review, self-scoring, retry and transfer limitations. Include a first-session walkthrough and the approved research links; label company practice as reported/adapted. Check links and keep cheats separate from blind prompts.
- [ ] Run `pnpm test`, `pnpm lint`, `pnpm build`, then `TEST_STATIC=1 pnpm test:e2e`. Expect all suites green, production worker loading and 83 working public routes (1 + 56 + 13 + 13, excluding framework error pages). Check narrow and desktop layouts, keyboard-only flow, visible focus, contrast, reduced motion and return navigation on the export.
- [ ] Run `git diff --check` and inspect changed paths. Commit `docs: replace calendar prep with the verified mastery guide`. Report results, remaining limitations and local launch instructions. Do not deploy.
