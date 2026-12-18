# Must-know basics

Recite these under pressure. Skip long theory—this is the interview floor.

## Operation costs (typical)

| Structure / op | Average | Notes |
| -------------- | ------- | ----- |
| Array index / append | O(1) | Insert/delete in middle O(n) |
| Hash map get / set / delete | O(1) avg | Worst O(n) on collisions; fine to say avg |
| Stack / queue push & pop | O(1) | |
| Binary heap push / pop | O(log n) | Peek O(1) |
| Sort | O(n log n) | |
| Binary search on sorted | O(log n) | |
| DFS / BFS over graph | O(V + E) | |

## When to reach for what

| Situation | Reach for |
| --------- | --------- |
| Count, group, “have we seen this”, O(1) lookup | Hash map / set |
| Sorted array; pair / triplet with a target | Two pointers (often after sort) |
| Longest / shortest **contiguous** subarray or substring with a condition | Sliding window |
| Range sum, “subarray sum equals k” | Prefix sum (+ hash for equals k) |
| Nesting, undo, path segments, matching brackets | Stack |
| Next greater / smaller, spans | Monotonic stack |
| “Minimum capacity / speed such that …” | Binary search on the answer |
| Local choice that never hurts later | Greedy (prove or use known pattern) |
| Overlapping subproblems; min/max ways / cost | DP |
| All subsets / permutations / constrained search | Backtracking |
| Connected components, “same group”, merge accounts | Union-find (or DFS/BFS) |
| Shortest path unweighted / level order | BFS |
| Tree diameter / explore all | DFS or two BFS |

## Interview hygiene

1. Clarify input ranges, empty cases, and whether order matters.
2. Walk one example before coding.
3. State time and space **before** or as you finish.
4. Test edges: empty, length 1, duplicates, already optimal / worst case.
5. If you cut a corner, say so and what you’d do with more time.

## Space–time tradeoff

Faster often means more memory (hash maps, DP tables). Name the tradeoff; interviewers expect it.
