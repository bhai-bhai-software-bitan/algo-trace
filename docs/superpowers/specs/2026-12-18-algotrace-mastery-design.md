# AlgoTrace: Expedition journey and Studio workspace

**Design for review · 18 December 2026**

The question each time you sit down is “What do I do next?” The question before leveling up is “Can I solve a different problem without seeing the answer?”

## Decisions and scope

Maruf chose the hybrid experience: **A, Expedition** for the journey dashboard and **B, Studio** for focused coding. Progress is self-paced. Each level requires a practical assessment, not a date, a checked box or an XP total. Save locally and carry a complete session between computers in one file. Keep JavaScript and the existing static site.

World 1 is competitive programming for Agoda and Grab. Teach the fundamentals, recognition cues and implementation shortcuts in `docs/interview-prep/` alongside the actual exercises. One focused hour is a useful session, never a deadline. System design, platform engineering and analytical/leadership work are future worlds, not unfinished tasks in the current checklist. No login, backend, cloud sync, leaderboard, streak penalties, external AI grader or claim of interview certification.

The detailed rules below are proposed defaults for approval, not additional user decisions.

## Approaches

- A conventional checklist is quick to scan, but makes “visited” look like “mastered.”
- An RPG map everywhere makes progress tangible but competes with the code for attention.
- **Chosen hybrid:** show the adventure between sessions; remove the game chrome while solving. Use consistent level names, progress and return navigation across both surfaces.
- For assessment, a quiz alone misses implementation; compulsory timed mocks would penalize early learning. **Chosen practical mastery:** combine recognition, independent code and a complexity explanation. Timing is informational only.
- For transfers, a full versioned JSON snapshot preserves a session without an account. It requires manual transfer and explicit replacement; unlike a merge, it cannot silently combine two different in-progress attempts.

## The experience

**Expedition · `/`** replaces the dated `StudyPathSection`. A dark evergreen landscape with layered mountain ridges, a winding route, pale green completed marks, an amber current marker and muted padlocks. A panel beside the map shows the current level, one plain-language objective, a short checklist, boss status and one primary action. Show earned XP separately from levels mastered. Keep the searchable problem library accessible without scrolling through the entire path.

- First visit: **Start Level 00**. Subsequent visits: **Continue journey** opens the saved activity, even mid-assessment. After passing, point to the next level. After the final pass, show the world trophy, report and replay choices.
- Selecting a past node opens review. Selecting a locked one explains the prerequisite. Exploring a node or browsing the library does not move the resume point. Provide a complete keyboard-accessible level list alongside the map. On narrow screens put the current mission before the compact route. Use text and icons as well as color; respect reduced motion.
- The header offers **Trophies**, **Mastery report** and **Save / Load**. A trophy records a level's first pass. The report lists attempts, first-time passes, recurring misses by pattern and a linked revision queue. Do not show invented sample progress.

**Studio · existing `/problems/<slug>/` and assessment workspace.** Warm paper background, dark text, restrained rust accents, readable headings and a monospace editor. Use a slim breadcrumb back to Expedition. Put the prompt, constraints and examples beside the editor; below it show cases and results. Stack these on mobile. Keep the current JavaScript paste/upload, custom cases, line highlighting, variable views and playback controls. Show no map or XP interruptions during solving.

- In practice, start with the function signature or the learner's draft. Hide reference code and its trace until explicit review. Keep hints separate from solutions. Run the learner's code only on an explicit action. Preserve the last working solution independently of the draft. Show a clear state for saving, saved and save failed.
- In an assessment, show only the prompt, public examples and the current attempt. No tags, hints, reference solution, previous solution or visualizer before submission. Preserve a separate draft per attempt. A direct URL must respect the same gate as the map. Ordinary library practice remains free; it cannot unlock later levels.
- Example: Level 03 shows “Recognize a valid window” and “Trace the two boundaries” checked. **Resume practice** reopens the draft for Longest Substring Without Repeating Characters. Completing it and Subarray Product Less Than K unlocks the challenge, not Level 04.

## Curriculum and missions

Replace the date-based records in `src/data/study-path.ts` with stable world, level, mission and problem IDs. Link to `src/data/problems/index.ts` by slug; never infer a skill solely from company tags. Keep the two untagged foundations. Preserve reported company labels and distinguish adapted problems from exact statements. No promise that these are future interview questions.

Each level has a short lesson (when to use the idea, when it fails, complexity), a worked trace or dry run, required practice, then the boss. Pair each solution review with a plain explanation, a JavaScript skeleton to recall, a tricky input and time/space costs. For mixed practice, reveal the pattern only after the attempt. Lessons and walkthroughs can be checked by the learner; practice needs a passing run on all required cases and a short review marked complete. User-added cases are for debugging, not grading. Optional drills never block the boss.

**Proposed allocation:** the 56 existing problems each have one home. Required problems appear before the semicolon; remaining entries are extra drills. Names below abbreviate the catalog titles.

- **00 · Fundamentals:** Fizz Buzz, Find the Child; Happy Number. Cover Big-O, JS numeric sorting, maps/sets, stack/queue costs, edge cases and input limits.
- **01 · Arrays, strings & hashing:** Contains Duplicate, Two Sum, Group Anagrams; Rank Transform, Sort by Increasing Frequency, Repeated Substring Pattern.
- **02 · Sorting & two pointers:** Sorted Squares, 3Sum; Minimum Absolute Difference, Sort Colors, Backspace String Compare.
- **03 · Sliding window:** Longest Substring Without Repeating Characters, Subarray Product Less Than K. Explain why a shrinking rule needs the right constraints.
- **04 · Prefix sums:** Find Pivot Index, Subarray Sum Equals K. Contrast signed inputs with the previous level.
- **05 · Stacks:** Valid Parentheses, Simplify Path, Daily Temperatures, Decode String; Next Greater Element I, Remove Adjacent Duplicates II, Reverse Substrings Between Parentheses, Formula Weight.
- **06 · Binary search:** Koko Eating Bananas, Ship Packages Within Days; Smallest Divisor. Teach monotonic feasibility and safe midpoint arithmetic.
- **07 · Greedy:** Stock I, Jump Game, Jump Game II, Minimum Food Buckets; Stock II, Eliminate Maximum Monsters, Lexicographically Smallest String, Reconstruct a 2-Row Binary Matrix, Integer to Roman, Reorganize String.
- **08 · Dynamic programming:** Climbing Stairs, House Robber, Coin Change, Unique Paths II, Minimum Cost for Tickets; Triangle, Longest Increasing Subsequence, Longest String Chain.
- **09 · Backtracking:** Subsets, Permutations.
- **10 · Graphs & trees:** Diameter Endpoints, Accounts Merge. Teach traversal, visited state and union-find.
- **11 · Mixed practice:** Insert Delete GetRandom, Maximum Team Size, Number of Steps in Binary; Adding Two Negabinary Numbers, Sliding Window Maximum. Include short references on sweep lines, simulation and deques.
- **12 · Blind interview:** two mixed re-solves from distinct earlier levels, prioritizing recorded misses, then a two-problem final boss. No hints about pattern selection. Prompt the learner to explain choices aloud.

Keep the six prep documents useful outside the app. Replace the calendar in `30-day-plan.md` with a level guide, update `START.md`, both READMEs, `basics.md`, `pattern-cheatsheet.md` and `session-protocol.md` and remove active deadline references. Publish the lesson content inside the static app, not just file paths. Share the ordered curriculum with the docs via a generated or consistency-checked list. Retain the suggested 5-minute recall, 40-minute solve and 15-minute review rhythm. In practice only, offer a signal after getting stuck; a learner may pause at any point.

## Practical assessment

1. Completing required missions makes **Start boss challenge** available. Draw a separate, original problem outside the practice catalog. Supply two distinct versions per level, including two pairs for the final. Use unattempted versions first, then rotate without immediate repeats and label replays honestly. Changing only input values does not count as a new version.
2. Ask three short recognition/edge-case questions. Require at least two correct, all mandatory code cases passing, and correct time and space selections for the requested algorithmic target. Require a brief written justification. Compare it with a worked rubric after submission and require the learner to confirm the key reasoning or mark it for revision. Display the explanation as **self-reviewed**; the browser does not verify prose or infer arbitrary code complexity. The final requires both programs and both explanations in one attempt.
3. **Run examples** gives feedback without closing the attempt. **Submit** records the attempt. Closing the page, pausing, or a runner infrastructure error is not a failure. Resume the same prompt, quiz order and answers. A failed attempt records the missed criteria, recommends a specific lesson or drill and allows unlimited retries. No loss of previous wins or requirement to redo the entire level. A pass unlocks exactly the next level.
4. Award 10 XP for the first completion of each required lesson/walkthrough, 25 per unique completed practice problem and 100 per first boss pass. No XP for repeated checks, retries or imports. Compute unlocks, totals and trophies from completion and assessment records. Replays never revoke a pass. Record `pattern`, `bug` or `complexity` misses with notes and clear revision items on a successful re-solve.

Use curated normal, boundary and adversarial cases, including at least three non-example cases per boss problem. Check reference answers and common wrong approaches. Each case uses fresh inputs and a problem-specific comparator where multiple outputs are valid (e.g. unordered groups, valid tree endpoints). Treat examples hidden in the UI as practice material, not server secrets. Do not grade using only the selected visualizer case or its 500-step trace ceiling. Run grading off the UI thread with bounded execution and cancellation; keep tracing for small review cases. Never execute learner code as a side effect of loading or rendering a page.

### Proposed rules for edge cases

- **Credit:** a passing practice run plus review in the library counts when its level opens. It never skips the lesson, walkthrough or boss. Level 12 re-solves always require fresh attempts. Start each from a blank signature without old drafts, pattern labels, hints or traces. Save these separately; allow resumption and show review after submission.
- **Final:** one shared three-question quiz, with the same two-correct threshold. Both problems must independently pass every required case and complexity check. Submit the pair together. Automated failure closes the attempt; retry a different pair. An automated pass waits for self-review. Choosing “Revise explanation” keeps the same submission pending and lets the learner revise just the reasoning. Award the pass only after every explanation is confirmed.
- **Revision:** a fresh, unassisted passing run on the original practice problem clears that practice miss. A later pass of the same level's boss clears its assessment misses, even on a different variant. Retain attempt history. Choose Level 12 practice from open misses first, then historical misses, then previously completed tasks, without repeating a level. Freeze those choices on first entry.
- **Execution:** isolate explicitly run learner code from the app's origin, saved profile and network for both grading and tracing. Pass only the source, function contract and case inputs into the runner. Bound runtime and result size; handle cancellation or timeout without losing the draft. The 500-step trace limit is for visualization, not isolation. This is personal practice, not a tamper-proof remote judge.

## Save, move and resume

Use one versioned local profile with transactional browser storage for the active save and a last pre-import backup. No network transfer. Make import, migration and completion updates atomic. Autosave changes, including invalid or incomplete drafts, and flush pending edits when navigating or exporting. Warn about blocked storage, stale tabs or quota failures; keep the in-memory session exportable. Do not silently overwrite a newer save from another tab.

- On first use, migrate `algotrace.practice.v1` solutions and cases by slug. Map `algotrace.study-path.v1` day checks to historical practice activity using the original day-to-primary mapping. Do not treat checks as test passes or boss wins. Preserve the old data until migration succeeds, make migration idempotent and report unreadable entries. Never rerun legacy code automatically.
- **Export save** downloads `algotrace-save-YYYY-MM-DD.json` with format ID, schema and curriculum versions, export timestamp, checklist, attempts and results, XP/trophy evidence, notes, revision queue, practice source, drafts, custom tests and resume state. Include active level, mission, mode, problem, selected case, editor selection, quiz and submission stage, ongoing boss variant and review step. Restore a paused trace position after explicit rerun, not a running process. Exclude unrelated browser storage, actual executables, generated timelines and prior backup files. Treat plain-text saves as personal files.
- **Import save** validates size, structure, supported versions, IDs and references before showing progress, date and replacement consequences. Cancel does nothing. On confirmation, back up the current profile and replace it as one operation. Offer undo via that backup. Never merge diverging histories. Reject incompatible or malformed files without partial writes. Migrate known older schemas; use explicit ID aliases for renamed content. Recompute derived state. Imported JavaScript is inert text until reviewed and explicitly run, even on reload or opening an existing problem.
- Example acceptance test: export halfway through an unanswered boss with a partially typed function, import on a different computer, then **Continue journey**. The same questions, answers, draft and selected example must be present without a new attempt, a solution reveal or code execution.

## Delivery boundaries and checks

Keep static export and Firebase Hosting, existing problem links and browser-only execution. Check all 13 levels, unique problem coverage, mission prerequisites, every boss version, wrong answers, recovery, final completion and repeated submissions. Test cold start, legacy migration, save round-trip, cancellation, backup restore, corrupted files, future versions and storage failures. Verify keyboard and mobile navigation, visible focus, reduced motion, readable contrast and the return from Studio to Expedition. Run project lint and production build. No deployment as part of design approval.

The builder chooses component boundaries, illustration technique, editor implementation, storage adapter, exact questions, test inputs and instructional wording within these requirements. Keep the map decorative where possible and all actions accessible without it.

## Research basis

[Agoda's engineering guide](https://careersatagoda.com/blog/how-we-hire-agodas-tech-team-interview-process/) describes a possible online test and distinct coding, platform, design and culture rounds. [Grab's engineering guide](https://www.grab.careers/en/how-we-hire/engineering/) describes one or two live coding problems and explaining decisions. Neither specifies the pass criteria above. Those are practice rules inspired by [mastery learning](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/mastery-learning) and [Khan Academy's distinction between practice and mastery](https://support.khanacademy.org/hc/en-us/articles/5548760867853), not a validated prediction of hiring success.
