# [1201. Ugly Number III](https://leetcode.com/problems/ugly-number-iii)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content"><p>An <strong>ugly number</strong> is a positive integer that is divisible by <code>a</code>, <code>b</code>, or <code>c</code>.</p>

<p>Given four integers <code>n</code>, <code>a</code>, <code>b</code>, and <code>c</code>, return the <code>n<sup>th</sup></code> <strong>ugly number</strong>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<pre><strong>Input:</strong> n = 3, a = 2, b = 3, c = 5
<strong>Output:</strong> 4
<strong>Explanation:</strong> The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3<sup>rd</sup> is 4.
</pre>

<p><strong class="example">Example 2:</strong></p>

<pre><strong>Input:</strong> n = 4, a = 2, b = 3, c = 4
<strong>Output:</strong> 6
<strong>Explanation:</strong> The ugly numbers are 2, 3, 4, 6, 8, 9, 10, 12... The 4<sup>th</sup> is 6.
</pre>

<p><strong class="example">Example 3:</strong></p>

<pre><strong>Input:</strong> n = 5, a = 2, b = 11, c = 13
<strong>Output:</strong> 10
<strong>Explanation:</strong> The ugly numbers are 2, 4, 6, 8, 10, 11, 12, 13... The 5<sup>th</sup> is 10.
</pre>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= n, a, b, c &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= a * b * c &lt;= 10<sup>18</sup></code></li>
	<li>It is guaranteed that the result will be in range <code>[1, 2 * 10<sup>9</sup>]</code>.</li>
</ul>
</div>

<p>&nbsp;</p>

## Solutions

**Solution: `Math + Binary Search`**

- Time complexity: <em>O(logn)</em>
- Space complexity: <em>O(1)</em>

<p>&nbsp;</p>

### **JavaScript**

```js
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
const nthUglyNumber = function (n, a, b, c) {
  const lcmAB = lcm(a, b);
  const lcmBC = lcm(b, c);
  const lcmAC = lcm(a, c);
  const lcmABC = lcm(lcmAB, c);
  let left = Math.min(a, b, c);
  let right = Number.MAX_SAFE_INTEGER;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const total = getCount([a, b, c], mid);
    const dup1 = getCount([lcmAB, lcmBC, lcmAC], mid);
    const dup2 = getCount([lcmABC], mid);
    const nth = total - dup1 + dup2;

    nth >= n ? (right = mid - 1) : (left = mid + 1);
  }

  return left;
};

function getCount(values, target) {
  return values.reduce((count, val) => {
    return count + Math.floor(target / val);
  }, 0);
}

function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
```
