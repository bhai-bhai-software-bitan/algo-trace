# Pattern cheat sheet (JavaScript)

**How to use:** Cover the template column. From the signal alone, name the pattern, then rewrite the skeleton from memory. Templates are starting points—adapt to the problem.

## Signal → pattern

| Signal in the problem | Pattern |
| --------------------- | ------- |
| Count / group / seen before / O(1) lookup | Hash map |
| Sorted; pair or triplet vs target | Two pointers |
| Longest/shortest **contiguous** subarray/substring + condition | Sliding window |
| Subarray sum / range; “equals k” | Prefix sum (+ hash) |
| Brackets, nesting, undo, path collapse | Stack |
| Next greater/smaller; days until warmer | Monotonic stack |
| Min/max value such that a feasibility check passes | Binary search on answer |
| Jump farthest; stock unlimited; local optimal | Greedy |
| Min/max cost or ways with overlapping choices | 1D / grid DP |
| All subsets / permutations | Backtracking |
| Same component / merge groups | Union-find / DFS |
| Level by level; unweighted shortest | BFS |

---

## Hash map

```js
function solve(nums) {
  const map = new Map(); // key -> index or count
  for (let i = 0; i < nums.length; i++) {
    const need = /* derived from nums[i] */;
    if (map.has(need)) return /* answer from map.get(need) */;
    map.set(nums[i], i); // or map.set(key, (map.get(key) ?? 0) + 1)
  }
  return /* default */;
}
// Time O(n), space O(n)
```

## Two pointers

```js
function twoPointers(arr) {
  arr.sort((a, b) => a - b); // if not already sorted
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) {
      /* record */ left++;
      right--;
    } else if (sum < target) left++;
    else right--;
  }
}
// After sort: O(n log n); pointers O(n). Space O(1) extra (ignore sort).
```

## Sliding window

```js
function slidingWindow(s) {
  const seen = new Map(); // or Set / counts
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    // add s[right] into window
    while (/* window invalid */) {
      // remove s[left]
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
// Time O(n), space O(k) alphabet / distinct keys
```

## Prefix sum + hash

```js
function subarraySum(nums, k) {
  const prefixCount = new Map([[0, 1]]);
  let sum = 0;
  let ans = 0;
  for (const x of nums) {
    sum += x;
    ans += prefixCount.get(sum - k) ?? 0;
    prefixCount.set(sum, (prefixCount.get(sum) ?? 0) + 1);
  }
  return ans;
}
// Time O(n), space O(n)
```

## Stack (matching / decode / path)

```js
function withStack(s) {
  const stack = [];
  for (const ch of s) {
    if (/* opens or push case */) stack.push(ch);
    else {
      if (!stack.length) return false;
      const top = stack.pop();
      // match or merge with top
    }
  }
  return stack.length === 0;
}
// Time O(n), space O(n)
```

## Monotonic stack (next greater)

```js
function nextGreater(nums) {
  const ans = Array(nums.length).fill(-1);
  const stack = []; // indices, values increasing or decreasing
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      const j = stack.pop();
      ans[j] = nums[i];
    }
    stack.push(i);
  }
  return ans;
}
// Time O(n), space O(n)
```

## Binary search on answer

```js
function feasible(mid, /* inputs */) {
  // return true if mid capacity/speed/limit works
}

function minAnswer(lo, hi) {
  let ans = hi;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (feasible(mid)) {
      ans = mid;
      hi = mid - 1;
    } else lo = mid + 1;
  }
  return ans;
}
// Time O(n log R) if feasible is O(n); space O(1)
```

## Greedy (jump / stock II shape)

```js
function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}
// Time O(n), space O(1)
```

## 1D DP

```js
function dp1D(n /* or nums */) {
  // dp[i] = best / ways for prefix ending at i
  const dp = Array(n + 1).fill(0);
  dp[0] = /* base */;
  for (let i = 1; i <= n; i++) {
    dp[i] = /* from dp[i-1], dp[i-2], ... */;
  }
  return dp[n];
}
// Time O(n * transitions), space O(n) — often roll to O(1)
```

## Backtracking

```js
function backtrack(start, path, result, nums) {
  result.push(path.slice()); // for subsets: every state is valid
  for (let i = start; i < nums.length; i++) {
    path.push(nums[i]);
    backtrack(i + 1, path, result, nums);
    path.pop();
  }
}
// Time exponential; space O(n) recursion depth
```

## Union-find (sketch)

```js
function createUF(n) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };
  return { find, union, parent };
}
```

## Complexity pocket card

| Pattern | Typical time | Extra space |
| ------- | ------------ | ----------- |
| Hash / two pointers (after sort) | O(n) / O(n log n) | O(n) / O(1) |
| Sliding window | O(n) | O(k) |
| Stack / monotonic stack | O(n) | O(n) |
| Binary search on answer | O(n log R) | O(1) |
| 1D DP | O(n)…O(nW) | O(n) or O(1) |
| Backtracking | Exponential | O(n) |
