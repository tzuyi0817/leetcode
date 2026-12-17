# [3435. Frequencies of Shortest Supersequences](https://leetcode.com/problems/frequencies-of-shortest-supersequences)

## Description

<div class="xg0bVG_html" data-qd-rendered-description="" data-track-load="description_content" data-snow-content="true"><p>You are given an array of strings <code>words</code>. Find all <strong>shortest common supersequences (SCS)</strong> of <code><font face="monospace">words</font></code> that are not <span data-keyword="permutation-string" class=" cursor-pointer relative text-dark-blue-s text-sm"><button type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_v_" data-state="closed" class="">permutations</button></span> of each other.</p>

<p>A <strong>shortest common supersequence</strong> is a string of <strong>minimum</strong> length that contains each string in <code>words</code> as a <span data-keyword="subsequence-string-nonempty" class=" cursor-pointer relative text-dark-blue-s text-sm"><button type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_10_" data-state="closed" class="">subsequence</button></span>.</p>

<p>Return a 2D array of integers <code>freqs</code> that represent all the SCSs. Each <code>freqs[i]</code> is an array of size 26, representing the frequency of each letter in the lowercase English alphabet for a single SCS. You may return the frequency arrays in any order.</p>

<p>&nbsp;</p>
<p><strong class="example">Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">words = ["ab","ba"]</span></p>

<p><strong>Output: </strong>[[1,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]</p>

<p><strong>Explanation:</strong></p>

<p>The two SCSs are <code>"aba"</code> and <code>"bab"</code>. The output is the letter frequencies for each one.</p>
</div>

<p><strong class="example">Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">words = ["aa","ac"]</span></p>

<p><strong>Output: </strong>[[2,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]</p>

<p><strong>Explanation:</strong></p>

<p>The two SCSs are <code>"aac"</code> and <code>"aca"</code>. Since they are permutations of each other, keep only <code>"aac"</code>.</p>
</div>

<p><strong class="example">Example 3:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">words = </span>["aa","bb","cc"]</p>

<p><strong>Output: </strong>[[2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]</p>

<p><strong>Explanation:</strong></p>

<p><code>"aabbcc"</code> and all its permutations are SCSs.</p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 256</code></li>
	<li><code>words[i].length == 2</code></li>
	<li>All strings in <code>words</code> will altogether be composed of no more than 16 unique lowercase letters.</li>
	<li>All strings in <code>words</code> are unique.</li>
</ul>
</div>

<p>&nbsp;</p>

## Solutions

**Solution: `Depth-First Search`**

- Time complexity: <em>O(2<sup>16</sup>)</em>
- Space complexity: <em>O(n)</em>

<p>&nbsp;</p>

### **JavaScript**

```js
/**
 * @param {string[]} words
 * @return {number[][]}
 */
const supersequences = function (words) {
  const BASE_CODE = 'a'.charCodeAt(0);
  const edges = words.map(([a, b]) => {
    const codeA = a.charCodeAt(0) - BASE_CODE;
    const codeB = b.charCodeAt(0) - BASE_CODE;

    return [codeA, codeB];
  });

  const nodes = [...new Set(edges.flat())];
  const n = nodes.length;
  const nodeMap = new Map();
  const graph = Array.from({ length: n }, () => []);

  for (let index = 0; index < n; index++) {
    nodeMap.set(nodes[index], index);
  }

  for (const [a, b] of edges) {
    const indexA = nodeMap.get(a);
    const indexB = nodeMap.get(b);

    graph[indexA].push(indexB);
  }

  const VISITING = 'VISITING';
  const VISITED = 'VISITED';
  const doubledSubsets = [];

  const isCycle = doubledSet => {
    const states = new Array(26).fill('');

    const dfs = node => {
      if (states[node] === VISITING) return true;

      if (states[node] === VISITED) return false;

      states[node] = VISITING;

      if (!doubledSet.has(node)) {
        for (const next of graph[node]) {
          if (doubledSet.has(next)) continue;

          if (dfs(next)) return true;
        }
      }

      states[node] = VISITED;

      return false;
    };

    for (let index = 0; index < n; index++) {
      if (dfs(index)) return true;
    }

    return false;
  };

  const generateSubsets = (start, size, subset) => {
    if (subset.length === size) {
      const doubledSet = new Set(subset);

      if (!isCycle(doubledSet)) {
        doubledSubsets.push(doubledSet);
      }

      return;
    }

    for (let index = start; index < n; index++) {
      subset.push(index);
      generateSubsets(index + 1, size, subset);
      subset.pop();
    }
  };

  for (let size = 0; size <= n; size++) {
    generateSubsets(0, size, []);

    if (doubledSubsets.length) break;
  }

  return doubledSubsets.map(doubledSet => {
    const result = new Array(26).fill(0);

    for (let index = 0; index < n; index++) {
      const code = nodes[index];

      result[code] = doubledSet.has(index) ? 2 : 1;
    }

    return result;
  });
};
```
