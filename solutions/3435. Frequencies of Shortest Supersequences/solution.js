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
