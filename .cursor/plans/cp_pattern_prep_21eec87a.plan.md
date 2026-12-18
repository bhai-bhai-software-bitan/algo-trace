---
name: CP Pattern Prep
overview: "30-day (9 Dec–9 Jan), ~1h/day pattern-first Agoda/Grab prep in AlgoTrace: must-know basics, JS signal→template cheat sheet, ordered problem path, and a light study-path surface on the home page."
todos:
  - id: prep-docs
    content: "Create docs/interview-prep: README, basics, JS pattern cheatsheet, session protocol"
    status: completed
  - id: day-plan
    content: Write 30-day-plan.md mapping each day to pattern + AlgoTrace slug(s)
    status: completed
  - id: study-path-data
    content: Add src/data/study-path.ts as ordered phases/days source of truth
    status: completed
  - id: home-path-ui
    content: Surface Pattern path on home page with links to problem routes
    status: completed
  - id: verify-local
    content: pnpm lint/build or smoke that home + problem links resolve for study-path slugs
    status: completed
isProject: false
---

# Agoda/Grab Pattern Crash (9 Dec → 9 Jan)

## Intent

Get interview-fast at **pattern recognition + JavaScript templates** for Agoda/Grab-style problems, using [AlgoTrace](https://algotrace-ac31a.web.app/) (~56 tagged problems). Apply from January; this month is deliberate muscle memory, not random LeetCode volume.

**Constraints:** ~1 hour/day (2h max). Language for practice: **JavaScript** (matches the tracer). Senior background → skip long theory; keep only must-know complexity and “when to reach for X.”

## Approaches considered

- Company queue order — rejected (weak on unknown recognition).
- **Pattern crash, then mix — chosen.**
- Fundamentals-heavy first — rejected (burns the ~30h budget).

## Goals / non-goals / anti-goals

- **Goals:** Spot the pattern in ~2 minutes; write the JS skeleton from memory; finish Easy/Medium Agoda–Grab shapes in one sitting; leave a reusable cheat sheet + ordered path in the repo.
- **Non-goals:** Finish every NeetCode 150; C++/Java competitive templates; full system-design course (note Agoda senior loops often add design later—out of this month’s DSA focus).
- **Anti-goals:** Memorizing full solutions; only watching built-in visualizer solutions; skipping the timed solo attempt.

## Daily 60-minute protocol (fixed)

1. **5 min** — Rewrite today’s pattern template from memory (no peek).
2. **35–40 min** — Blind solve on the day’s AlgoTrace problem: paste JS via existing practice UI; timer on; no solution peek.
3. **10–15 min** — Compare to builtin, step the visualizer on the failing case, note _one_ miss reason (pattern / bug / complexity).
4. **If stuck at 25 min** — read signals only (not full code), restart once; if still stuck, study builtin + re-solve tomorrow’s warm-up.

Optional 2nd hour: one more problem in the same pattern, or a 10-problem “name the pattern only” drill from the cheat sheet.

## Must-know basics (Days 1–2, then reuse)

Short reference only—what you must recite under pressure:

- Big-O of array / hash map / stack / queue / heap / sort / binary search
- When: hash vs sort; two pointers on sorted; sliding window for contiguous; stack for nest/next-greater; binary search on answer for “min max such that…”; DP for overlapping subproblems / “min/max ways”
- Interview hygiene: clarify constraints, examples, complexity out loud, test edge cases (empty, 1, duplicates)

Sources informing this: pattern-signal practice ([TechScreen patterns](https://techscreen.app/articles/coding-interview-patterns-cheat-sheet-2026), [Grokking DSA cheat sheet](https://www.grokkingthecodinginterview.com/blog/dsa-patterns-cheat-sheet), [Tech Interview Handbook](https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/)); company topic skew from [CodeJeet Agoda](https://codejeet.com/company/agoda) / [Grab](https://codejeet.com/company/grab).

## Pattern order + AlgoTrace mapping

| Phase | Days  | Pattern                 | Example slugs in repo                                                                                               |
| ----- | ----- | ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| A     | 1–2   | Basics + Hash / Arrays  | `two-sum`, `contains-duplicate`, `group-anagrams`, `insert-delete-getrandom`                                        |
| B     | 3–4   | Two Pointers            | `three-sum`, `sort-colors`, `squares-of-a-sorted-array`, `backspace-string-compare`                                 |
| C     | 5–6   | Sliding Window          | `longest-substring-without-repeating`, `subarray-product-less-than-k` (Hard `sliding-window-maximum` only if ahead) |
| D     | 7–8   | Prefix Sum + Hash       | `find-pivot-index`, `subarray-sum-equals-k`                                                                         |
| E     | 9–11  | Stack / Monotonic       | `valid-parentheses`, `daily-temperatures`, `decode-string`, `next-greater-element-i`, `simplify-path`               |
| F     | 12–13 | Binary Search on answer | `koko-eating-bananas`, `ship-within-days`, `smallest-divisor`                                                       |
| G     | 14–16 | Greedy                  | `jump-game`, `jump-game-ii`, `best-time-to-buy-and-sell-stock-ii`, `eliminate-maximum-monsters`                     |
| H     | 17–20 | 1D / Grid DP            | `climbing-stairs`, `house-robber`, `coin-change`, `unique-paths-ii`, `minimum-cost-for-tickets`                     |
| I     | 21–22 | Backtracking + Graph/UF | `subsets`, `permutations`, `accounts-merge`, `diameter-endpoints`                                                   |
| J     | 23–24 | Leftover company sims   | `fizz-buzz`, `integer-to-roman`, `reorganize-string`, `maximum-team-size`, Grab math/sims                           |
| K     | 25–31 | Mixed / unknown         | Randomize remaining Agoda/Grab; 2-min pattern name then solve; track misses by pattern                              |

~1 primary problem per hour. Not every one of the 56 gets a deep first pass; leftovers feed Phase K or post–9 Jan. Prefer Medium reps once Easy template is solid.

```mermaid
flowchart LR
  basics[Basics_and_Hash] --> pointers[TwoPointers_Window]
  pointers --> stack[Stack_Prefix]
  stack --> search[BinarySearch_Greedy]
  search --> dp[DP_Backtrack_Graph]
  dp --> mix[Mixed_Blind_Drills]
```

## What we will add to the repo (builder scope)

Content-first, thin UI—no LMS.

1. **[`docs/interview-prep/`](docs/interview-prep/)**
   - `README.md` — how to run the month
   - `basics.md` — must-know table
   - `pattern-cheatsheet.md` — signal → pattern → JS skeleton → complexity (cheat codes)
   - `30-day-plan.md` — day → pattern → slug(s) → success check
   - `session-protocol.md` — the 60-minute loop
2. **[`src/data/study-path.ts`](src/data/study-path.ts)** — ordered phases/days with pattern id + problem slugs (single source of truth the UI and docs can share conceptually).
3. **Home page** ([`src/app/page.tsx`](src/app/page.tsx)) — a “Pattern path (to 9 Jan)” section listing phases/days with links to `/problems/<slug>/`, filterable alongside existing Agoda/Grab search. No progress backend; optional `localStorage` checkmarks only if cheap to add beside existing practice storage patterns in [`src/lib/scripts/storage.ts`](src/lib/scripts/storage.ts).

**Explicitly not in this plan:** new tracer features, TypeScript solutions, NeetCode 150 fill-out, system-design track.

## Success on 9 Jan

- You can rewrite ~10 core JS templates from memory.
- You have timed solo attempts on the high-value Agoda/Grab set (hash, window, stack, binary-search-on-answer, greedy, DP).
- Blind mixed drills show fewer “wrong pattern” misses than Week 2.
- Cheat sheet + 30-day doc remain your warm-up reference when applications start.
