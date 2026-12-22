# [3444. Minimum Increments for Target Multiples in an Array](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content"><p>You are given two arrays, <code>nums</code> and <code>target</code>.</p>

<p>In a single operation, you may increment any element of <code>nums</code> by 1.</p>

<p>Return <strong>the minimum number</strong> of operations required so that each element in <code>target</code> has <strong>at least</strong> one multiple in <code>nums</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3], target = [4]</span></p>

<p><strong>Output:</strong> <span class="example-io">1</span></p>

<p><strong>Explanation:</strong></p>

<p>The minimum number of operations required to satisfy the condition is 1.</p>

<ul>
	<li>Increment 3 to 4 with just one operation, making 4 a multiple of itself.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [8,4], target = [10,5]</span></p>

<p><strong>Output:</strong> <span class="example-io">2</span></p>

<p><strong>Explanation:</strong></p>

<p>The minimum number of operations required to satisfy the condition is 2.</p>

<ul>
	<li>Increment 8 to 10 with 2 operations, making 10 a multiple of both 5 and 10.</li>
</ul>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [7,9,10], target = [7]</span></p>

<p><strong>Output:</strong> <span class="example-io">0</span></p>

<p><strong>Explanation:</strong></p>

<p>Target 7 already has a multiple in nums, so no additional operations are needed.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= target.length &lt;= 4</code></li>
	<li><code>target.length &lt;= nums.length</code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>4</sup></code></li>
</ul>
</div>

<p>&nbsp;</p>

## Solutions

**Solution: `Math + Dynamic Programming`**

- Time complexity: <em>O(2<sup>target.length</sup>+n)</em>
- Space complexity: <em>O(2<sup>target.length</sup>+n)</em>

<p>&nbsp;</p>

### **JavaScript**

```js
/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
const minimumIncrements = function (nums, target) {
  const m = target.length;
  const MAX_MASK = 1 << m;
  const lcmMap = new Map();

  const getSubset = mask => {
    const subset = [];

    for (let index = 0; index < m; index++) {
      if (mask & (1 << index)) {
        subset.push(target[index]);
      }
    }

    return subset;
  };

  for (let mask = 1; mask < MAX_MASK; mask++) {
    const subset = getSubset(mask);

    lcmMap.set(mask, getLcm(subset));
  }

  let dp = Array.from({ length: MAX_MASK }, () => Number.MAX_SAFE_INTEGER);

  dp[0] = 0;

  for (const num of nums) {
    const costMap = new Map();
    const nextDp = [...dp];

    for (const [mask, lcm] of lcmMap) {
      const remainder = num % lcm;
      const cost = remainder ? lcm - remainder : 0;

      if (cost < 0) continue;

      costMap.set(mask, cost);
    }

    for (let prevMask = 0; prevMask < MAX_MASK; prevMask++) {
      for (const [mask, cost] of costMap) {
        const nextMask = prevMask | mask;
        const nextCost = dp[prevMask] + cost;

        nextDp[nextMask] = Math.min(nextCost, nextDp[nextMask]);
      }
    }

    dp = nextDp;
  }

  return dp[MAX_MASK - 1] === Number.MAX_SAFE_INTEGER ? -1 : dp[MAX_MASK - 1];
};

function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function getLcm(nums) {
  let result = 1;

  for (const num of nums) {
    result = lcm(result, num);
  }

  return result;
}
```
