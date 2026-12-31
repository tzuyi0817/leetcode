# [3500. Minimum Cost to Divide Array Into Subarrays](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content" data-snow-content="true">
  <p>You are given two integer arrays, <code>nums</code> and <code>cost</code>, of the same size, and an integer <code>k</code>.</p>

  <p>You can divide <code>nums</code> into <span data-keyword="subarray-nonempty" class=" cursor-pointer relative text-dark-blue-s text-sm"><button type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_u_" data-state="closed" class="">subarrays</button></span>. The cost of the <code>i<sup>th</sup></code> subarray consisting of elements <code>nums[l..r]</code> is:</p>

  <ul>
    <li><code>(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])</code>.</li>
  </ul>

  <p><strong>Note</strong> that <code>i</code> represents the order of the subarray: 1 for the first subarray, 2 for the second, and so on.</p>

  <p>Return the <strong>minimum</strong> total cost possible from any valid division.</p>

  <p>&nbsp;</p>
  <p><strong class="example">Example 1:</strong></p>

  <div class="example-block">
    <p><strong>Input:</strong> <span class="example-io">nums = [3,1,4], cost = [4,6,6], k = 1</span></p>
    <p><strong>Output:</strong> <span class="example-io">110</span></p>
    <p><strong>Explanation:</strong></p>
    The minimum total cost possible can be achieved by dividing <code>nums</code> into subarrays <code>[3, 1]</code> and <code>[4]</code>.
    <ul>
      <li>The cost of the first subarray <code>[3,1]</code> is <code>(3 + 1 + 1 * 1) * (4 + 6) = 50</code>.</li>
      <li>The cost of the second subarray <code>[4]</code> is <code>(3 + 1 + 4 + 1 * 2) * 6 = 60</code>.</li>
    </ul>
  </div>

  <p><strong class="example">Example 2:</strong></p>

  <div class="example-block">
    <p><strong>Input:</strong> <span class="example-io">nums = [4,8,5,1,14,2,2,12,1], cost = [7,2,8,4,2,2,1,1,2], k = 7</span></p>
    <p><strong>Output:</strong> 985</p>
    <p><strong>Explanation:</strong></p>
    The minimum total cost possible can be achieved by dividing <code>nums</code> into subarrays <code>[4, 8, 5, 1]</code>, <code>[14, 2, 2]</code>, and <code>[12, 1]</code>.
    <ul>
      <li>The cost of the first subarray <code>[4, 8, 5, 1]</code> is <code>(4 + 8 + 5 + 1 + 7 * 1) * (7 + 2 + 8 + 4) = 525</code>.</li>
      <li>The cost of the second subarray <code>[14, 2, 2]</code> is <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 7 * 2) * (2 + 2 + 1) = 250</code>.</li>
      <li>The cost of the third subarray <code>[12, 1]</code> is <code>(4 + 8 + 5 + 1 + 14 + 2 + 2 + 12 + 1 + 7 * 3) * (1 + 2) = 210</code>.</li>
    </ul>
  </div>

  <p>&nbsp;</p>
  <p><strong>Constraints:</strong></p>

  <ul>
    <li><code>1 &lt;= nums.length &lt;= 1000</code></li>
    <li><code>cost.length == nums.length</code></li>
    <li><code>1 &lt;= nums[i], cost[i] &lt;= 1000</code></li>
    <li><code>1 &lt;= k &lt;= 1000</code></li>
  </ul>
</div>

<p>&nbsp;</p>

## Solutions

**Solution: `Prefix Sum + Dynamic Programming`**

- Time complexity: <em>O(n<sup>2</sup>)</em>
- Space complexity: <em>O(n)</em>

<p>&nbsp;</p>

### **JavaScript**

```js
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
const minimumCost = function (nums, cost, k) {
  const n = nums.length;
  const prefixSum = Array.from({ length: n + 1 }, () => 0);
  const prefixCost = Array.from({ length: n + 1 }, () => 0);
  const dp = Array.from({ length: n + 1 }, () => -1);

  for (let index = 1; index <= n; index++) {
    prefixSum[index] = prefixSum[index - 1] + nums[index - 1];
    prefixCost[index] = prefixCost[index - 1] + cost[index - 1];
  }

  const getMinimumCost = prev => {
    if (prev >= n) return 0;

    if (dp[prev] !== -1) return dp[prev];

    const kCost = k * (prefixCost[n] - prefixCost[prev]);
    let result = Number.MAX_SAFE_INTEGER;

    for (let index = prev + 1; index <= n; index++) {
      const sum = prefixSum[index];
      const cost = prefixCost[index] - prefixCost[prev];
      const total = sum * cost + kCost + getMinimumCost(index);

      result = Math.min(total, result);
    }

    dp[prev] = result;

    return result;
  };

  return getMinimumCost(0);
};
```
