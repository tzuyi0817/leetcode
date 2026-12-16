# [3738. Longest Non-Decreasing Subarray After Replacing at Most One Element](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content"><p>You are given an integer array <code>nums</code>.</p>

<p>You are allowed to replace <strong>at most</strong> one element in the array with any other integer value of your choice.</p>

<p>Return the length of the <strong>longest non-decreasing <span data-keyword="subarray" class=" cursor-pointer relative text-dark-blue-s text-sm"><button type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_u_" data-state="closed" class="">subarray</button></span></strong> that can be obtained after performing at most one replacement.</p>

<p>An array is said to be <strong>non-decreasing</strong> if each element is greater than or equal to its previous one (if it exists).</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [1,2,3,1,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">4</span></p>

<p><strong>Explanation:</strong></p>

<p>Replacing <code>nums[3] = 1</code> with 3 gives the array [1, 2, 3, 3, 2].</p>

<p>The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">nums = [2,2,2,2,2]</span></p>

<p><strong>Output:</strong> <span class="example-io">5</span></p>

<p><strong>Explanation:</strong></p>

<p>All elements in <code>nums</code> are equal, so it is already non-decreasing and the entire <code>nums</code> forms a subarray of length 5.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code>​​​​​​​</li>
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
const longestSubarray = function (nums) {
  const n = nums.length;
  const suffix = Array.from({ length: n }, () => 1);
  let prefix = 0;
  let result = 0;

  for (let index = n - 2; index >= 0; index--) {
    if (nums[index + 1] >= nums[index]) {
      suffix[index] += suffix[index + 1];
    }
  }

  for (let index = 0; index < n; index++) {
    const num = nums[index];
    const prev = nums[index - 1];
    const next = nums[index + 1];
    const nextSuffix = suffix[index + 1] ?? 0;
    let maxLen = 1 + Math.max(prefix, nextSuffix);

    if (prev <= next) {
      maxLen = Math.max(prefix + 1 + nextSuffix, maxLen);
    }

    result = Math.max(maxLen, result);
    prefix = num >= prev ? prefix + 1 : 1;
  }

  return result;
};
```
