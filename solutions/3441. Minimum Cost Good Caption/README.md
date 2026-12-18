# [3441. Minimum Cost Good Caption](https://leetcode.com/problems/minimum-cost-good-caption)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content" data-snow-content="true"><p>You are given a string <code>caption</code> of length <code>n</code>. A <strong>good</strong> caption is a string where <strong>every</strong> character appears in groups of <strong>at least 3</strong> consecutive occurrences.</p>

<p>For example:</p>

<ul>
	<li><code>"aaabbb"</code> and <code>"aaaaccc"</code> are <strong>good</strong> captions.</li>
	<li><code>"aabbb"</code> and <code>"ccccd"</code> are <strong>not</strong> good captions.</li>
</ul>

<p>You can perform the following operation <strong>any</strong> number of times:</p>

<p>Choose an index <code>i</code> (where <code>0 &lt;= i &lt; n</code>) and change the character at that index to either:</p>

<ul>
	<li>The character immediately <strong>before</strong> it in the alphabet (if <code>caption[i] != 'a'</code>).</li>
	<li>The character immediately <strong>after</strong> it in the alphabet (if <code>caption[i] != 'z'</code>).</li>
</ul>

<p>Your task is to convert the given <code>caption</code> into a <strong>good</strong> caption using the <strong>minimum</strong> number of operations, and return it. If there are <strong>multiple</strong> possible good captions, return the <strong><span data-keyword="lexicographically-smaller-string" class=" cursor-pointer relative text-dark-blue-s text-sm"><button type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_u_" data-state="closed" class="">lexicographically smallest</button></span></strong> one among them. If it is <strong>impossible</strong> to create a good caption, return an empty string <code>""</code>.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">caption = "cdcd"</span></p>

<p><strong>Output:</strong> <span class="example-io">"cccc"</span></p>

<p><strong>Explanation:</strong></p>

<p>It can be shown that the given caption cannot be transformed into a good caption with fewer than 2 operations. The possible good captions that can be created using exactly 2 operations are:</p>

<ul>
	<li><code>"dddd"</code>: Change <code>caption[0]</code> and <code>caption[2]</code> to their next character <code>'d'</code>.</li>
	<li><code>"cccc"</code>: Change <code>caption[1]</code> and <code>caption[3]</code> to their previous character <code>'c'</code>.</li>
</ul>

<p>Since <code>"cccc"</code> is lexicographically smaller than <code>"dddd"</code>, return <code>"cccc"</code>.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">caption = "aca"</span></p>

<p><strong>Output:</strong> <span class="example-io">"aaa"</span></p>

<p><strong>Explanation:</strong></p>

<p>It can be proven that the given caption requires at least 2 operations to be transformed into a good caption. The only good caption that can be obtained with exactly 2 operations is as follows:</p>

<ul>
	<li>Operation 1: Change <code>caption[1]</code> to <code>'b'</code>. <code>caption = "aba"</code>.</li>
	<li>Operation 2: Change <code>caption[1]</code> to <code>'a'</code>. <code>caption = "aaa"</code>.</li>
</ul>

<p>Thus, return <code>"aaa"</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">caption = "bc"</span></p>

<p><strong>Output:</strong> <span class="example-io">""</span></p>

<p><strong>Explanation:</strong></p>

<p>It can be shown that the given caption cannot be converted to a good caption by using any number of operations.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= caption.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>caption</code> consists only of lowercase English letters.</li>
</ul>
</div>

<p>&nbsp;</p>

## Solutions

**Solution: `Dynamic Programming`**

- Time complexity: <em>O(n)</em>
- Space complexity: <em>O(n)</em>

<p>&nbsp;</p>

### **JavaScript**

```js
/**
 * @param {string} caption
 * @return {string}
 */
const minCostGoodCaption = function (caption) {
  const n = caption.length;

  if (n < 3) return '';

  const BASE_CODE = 'a'.charCodeAt(0);
  const lastCode = caption.at(-1).charCodeAt(0) - BASE_CODE;
  const dp = Array.from({ length: n }, () => {
    return new Array(26).fill('').map(() => {
      return new Array(3).fill(Number.MAX_SAFE_INTEGER);
    });
  });

  for (let code = 0; code < 26; code++) {
    dp[n - 1][code][0] = Math.abs(code - lastCode);
  }

  let minCost = Number.MAX_SAFE_INTEGER;

  for (let index = n - 2; index >= 0; index--) {
    const currentCode = caption[index].charCodeAt(0) - BASE_CODE;
    let nextMinCost = Number.MAX_SAFE_INTEGER;

    for (let code = 0; code < 26; code++) {
      const cost = Math.abs(code - currentCode);
      const prevCost = dp[index + 1][code];

      dp[index][code][0] = cost + minCost;
      dp[index][code][1] = cost + prevCost[0];
      dp[index][code][2] = cost + Math.min(prevCost[1], prevCost[2]);
      nextMinCost = Math.min(dp[index][code][2], nextMinCost);
    }

    minCost = nextMinCost;
  }

  let code = getNextCode(dp, 0, minCost);

  const result = [code, code, code];
  let cost = minCost;

  for (let index = 0; index < 3; index++) {
    cost -= appendCodeCost(caption[index], code, BASE_CODE);
  }

  let index = 3;

  while (index < n) {
    const nextCode = getNextCode(dp, index, cost);
    const isValidCode = Math.min(...dp[index][code]) <= cost;

    if ((nextCode !== null && nextCode < code) || !isValidCode) {
      cost -= appendCodeCost(caption[index], nextCode, BASE_CODE);
      cost -= appendCodeCost(caption[index + 1], nextCode, BASE_CODE);
      cost -= appendCodeCost(caption[index + 2], nextCode, BASE_CODE);
      code = nextCode;
      result.push(code, code, code);
      index += 3;
    } else {
      cost -= appendCodeCost(caption[index], code, BASE_CODE);
      result.push(code);
      index += 1;
    }
  }

  return result.map(code => String.fromCharCode(code + BASE_CODE)).join('');
};

function getNextCode(dp, index, cost) {
  for (let code = 0; code < 26; code++) {
    if (dp[index][code][2] === cost) {
      return code;
    }
  }

  return null;
}

function appendCodeCost(char, code, baseCode) {
  const charCode = char.charCodeAt(0) - baseCode;

  return Math.abs(charCode - code);
}
```
