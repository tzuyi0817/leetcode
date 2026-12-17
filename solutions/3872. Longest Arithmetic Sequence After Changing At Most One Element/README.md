# [3872. Longest Arithmetic Sequence After Changing At Most One Element](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content" data-snow-content="true"><p>You are given an integer array <code>nums</code>.</p>

<p>A <span data-keyword="subarray" class=" cursor-pointer relative text-dark-blue-s text-sm"><button type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_u_" data-state="closed" class="">subarray</button></span> is <strong>arithmetic</strong> if the difference between consecutive elements in the subarray is constant.</p>

<p>You can replace <strong>at most one</strong> element in <code>nums</code> with any <strong>integer</strong>. Then, you select an arithmetic subarray from <code>nums</code>.</p>

<p>Return an integer denoting the <strong>maximum</strong> length of the arithmetic subarray you can select.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [9,7,5,10,1]</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Replace <code>nums[3] = 10</code> with 3. The array becomes <code>[9, 7, 5, 3, 1]</code>.</li>
	<li>Select the subarray <code>[<u><strong>9, 7, 5, 3, 1</strong></u>]</code>, which is arithmetic because consecutive elements have a common difference of -2.</li>
</ul>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,6,7]</span></p>

<p><strong>Output:</strong> <span class="example-io">3</span></p>

<p><strong>Explanation:</strong></p>

<ul>
	<li>Replace <code>nums[0] = 1</code> with -2. The array becomes <code>[-2, 2, 6, 7]</code>.</li>
	<li>Select the subarray <code>[<u><strong>-2, 2, 6</strong></u>, 7]</code>, which is arithmetic because consecutive elements have a common difference of 4.</li>
</ul>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>4 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>
</div>

<p>&nbsp;</p>

## Solutions

**Solution: `Prefix Sum`**

- Time complexity: <em>O(n)</em>
- Space complexity: <em>O(n)</em>

<p>&nbsp;</p>

### **JavaScript**

```js
/**
 * @param {number[]} nums
 * @return {number}
 */
const longestArithmetic = function (nums) {
  const n = nums.length;
  const suffix = Array.from({ length: n }, () => 1);
  let prefix = 1;
  let prefixDiff = null;
  let result = 0;

  suffix[n - 2] = 2;

  for (let index = n - 3; index >= 0; index--) {
    const diff = nums[index + 1] - nums[index];
    const prevDiff = nums[index + 2] - nums[index + 1];

    suffix[index] += diff === prevDiff ? suffix[index + 1] : 1;
  }

  for (let index = 0; index < n; index++) {
    const prev = nums[index - 1];
    const next = nums[index + 1];
    const suffixDiff = nums[index + 2] - nums[index + 1];
    const nextSuffix = suffix[index + 1] ?? 0;
    const interval = next - prev;

    result = Math.max(1 + prefix, result, 1 + nextSuffix);

    if (prefixDiff === suffixDiff && interval === 2 * prefixDiff) {
      const len = prefix + 1 + nextSuffix;

      result = Math.max(len, result);
    }

    if (interval === 2 * prefixDiff) {
      result = Math.max(prefix + 2, result);
    }

    if (interval === 2 * suffixDiff) {
      result = Math.max(nextSuffix + 2, result);
    }

    if (index) {
      const diff = nums[index] - nums[index - 1];

      prefix = diff === prefixDiff ? prefix + 1 : 2;
      prefixDiff = diff;
    }
  }

  return result;
};
```
