---
name: AlgoTrace Mastery Journey
overview: Replace the dated checklist with Expedition, a 13-level Agoda/Grab journey, and Studio, a focused JavaScript workspace. Require practical assessments for advancement and make the entire session portable in one JSON file.
todos:
  - id: curriculum
    content: Define the 13-level curriculum and validate all 56 practice assignments.
    status: completed
  - id: challenge-content
    content: Write lessons, reviews, answer comparators and 26 boss variants with 28 original programs.
    status: completed
  - id: runner
    content: Isolate explicit JavaScript execution and separate grading from the 500-step visualizer.
    status: completed
  - id: progression
    content: Implement prerequisite checks, assessments, retries, XP, trophies and revision rules.
    status: completed
  - id: profile
    content: Migrate legacy saves and implement transactional autosave, JSON validation, replacement and undo.
    status: completed
  - id: studio
    content: Build Studio practice with drafts, custom cases, explicit review and playback.
    status: completed
  - id: assessments
    content: Connect level missions, guarded boss routes, blind re-solves and the two-program final.
    status: completed
  - id: expedition
    content: Build the Expedition trail, Continue journey, searchable library and mastery reports.
    status: completed
  - id: transfer
    content: Connect Save / Load and verify an unfinished assessment resumes on another computer.
    status: completed
  - id: verification
    content: Synchronize the standalone prep guide and verify tests, lint, build, static routes and accessibility.
    status: completed
isProject: false
---

# AlgoTrace: Expedition and Studio

Use the [approved design](docs/superpowers/specs/2026-12-18-algotrace-mastery-design.md) and [task-by-task implementation guide](docs/superpowers/plans/2026-12-18-algotrace-mastery.md). Deliver World 1 only: competitive programming for Agoda and Grab. Preserve static Firebase hosting, all existing problem links and browser-only practice. No deadlines, mandatory timers, backend, cloud sync or deployment.

## 1. Turn the prep guide into levels

- Replace the calendar in [src/data/study-path.ts](src/data/study-path.ts) with stable level and mission IDs. Map all 56 [catalog problems](src/data/problems/index.ts) exactly once: 33 required and 23 extra drills. Keep the original day mapping for migration.
- Publish the basics, recognition cues, JavaScript templates, worked traces and solution reviews from [docs/interview-prep/](docs/interview-prep/) inside the app. Keep the standalone guide consistent. Start Level 00 with fundamentals, Fizz Buzz and Find the Child.
- Author 26 boss variants containing 28 original programs outside the practice library. Give each problem examples, at least three additional test cases, a complexity target and a reasoning rubric.

## 2. Make progression depend on demonstrated skill

- Use one progression engine for the map and direct links. Require lesson and walkthrough checks, passing all required practice cases and completing review before the boss. Extra drills never block progress.
- Each boss requires 2 of 3 quiz answers, every mandatory code case, correct time and space selections and a written explanation confirmed against a self-review rubric. Failed attempts prescribe practice and rotate variants. Retries are unlimited.
- Level 12 starts with two blind re-solves from different levels, prioritizing misses. The final boss has two programs, one shared quiz and two explanations. Resume partial submissions without granting early credit.
- Award 10 XP per first lesson or walkthrough, 25 per unique practice completion and 100 per first boss pass. Only mastery unlocks levels. Derive trophies, reports and revision history from saved evidence.

## 3. Separate safe grading from visualization

- Refactor [src/lib/engine/tracer.ts](src/lib/engine/tracer.ts) and [ProblemVisualizerClient.tsx](src/components/workspace/ProblemVisualizerClient.tsx). Run JavaScript only on explicit action, inside QuickJS WASM in a cancellable worker without browser storage or network bindings. Bound execution, memory and output. Reject stale results after edits or imports.
- Grade every required case on fresh inputs, including valid alternative answers. Keep the 500-step limit for visual review only. Keep reference solutions out of initial practice views and assessment prompts. Static client assets are not a secure exam vault.

## 4. Preserve progress across computers

- Migrate [practice data](src/lib/scripts/storage.ts) and [old checkmarks](src/lib/study-path-progress.ts) into a versioned IndexedDB profile. Preserve case-only records and separate history for days 1 and 31 even though both point to Two Sum. Old checks and saved code do not confer mastery.
- Autosave drafts, last passing solutions, cases, notes, cursor, attempts, quiz answers, review stage and paused trace position. Export one dated JSON snapshot. Validate and preview before replacement, back up the old profile atomically and support undo. Prevent stale tabs from overwriting newer work. Never execute imported code on load.

## 5. Build the chosen experience

- **Studio:** retain [existing problem routes](src/app/problems/[slug]/page.tsx). Use a warm, light workspace with prompt, editor, cases and explicit solution review. Hide hints, tags, prior code and traces in blind assessments. Add static level and boss routes for 00–12.
- **Expedition:** replace [StudyPathSection](src/components/StudyPathSection.tsx) on the [home page](src/app/page.tsx) with the dark mountain trail, keyboard-accessible directory, current checklist and one Start or Continue action. Include search, trophies, mastery report, revision queue and Save / Load. Browsing does not move the resume point.

## 6. Verify before handoff

- Run focused Vitest and Playwright checks with each task. Validate all 56 reference solutions and 28 boss programs, common wrong answers, locked URLs, retries, repeated submissions and final completion.
- Transfer an unfinished boss between two clean browser contexts. Verify exact resume, no auto-run, corrupt-file rejection, concurrent edits, quota failures and backup restoration.
- Run `pnpm test`, `pnpm lint`, `pnpm build` and `TEST_STATIC=1 pnpm test:e2e`. Check all 83 public routes, worker loading, mobile layouts, keyboard navigation, contrast and reduced motion. Report verification results without publishing the app.
