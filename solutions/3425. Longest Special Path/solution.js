/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number[]}
 */
const longestSpecialPath = function (edges, nums) {
  const n = nums.length;
  const graph = Array.from({ length: n }, () => []);
  const prefixSum = [0];
  const lastSeenDepthMap = new Map();
  let maxLength = 0;
  let minNodes = n;

  for (const [u, v, length] of edges) {
    graph[u].push({ node: v, length });
    graph[v].push({ node: u, length });
  }

  const dfs = (node, prev, leftBoundary) => {
    const num = nums[node];
    const lastSum = prefixSum.at(-1) ?? 0;
    const prevDepth = lastSeenDepthMap.get(num) ?? -1;
    const depth = prefixSum.length - 1;

    leftBoundary = Math.max(prevDepth + 1, leftBoundary);
    lastSeenDepthMap.set(num, depth);

    const length = lastSum - prefixSum[leftBoundary];
    const nodes = depth - leftBoundary + 1;

    if (length > maxLength || (length === maxLength && nodes < minNodes)) {
      maxLength = length;
      minNodes = nodes;
    }

    for (const neighbor of graph[node]) {
      if (neighbor.node === prev) continue;

      prefixSum.push(lastSum + neighbor.length);
      dfs(neighbor.node, node, leftBoundary);
      prefixSum.pop();
    }

    lastSeenDepthMap.set(num, prevDepth);
  };

  dfs(0, -1, 0);

  return [maxLength, minNodes];
};
