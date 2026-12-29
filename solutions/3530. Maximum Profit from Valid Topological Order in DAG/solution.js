/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
const maxProfit = function (n, edges, score) {
  const MAX_MASK = 1 << n;
  const dp = Array.from({ length: MAX_MASK }, () => -1);
  const needs = Array.from({ length: n }, () => 0);

  for (const [u, v] of edges) {
    needs[v] |= 1 << u;
  }

  dp[0] = 0;

  for (let mask = 0; mask < MAX_MASK; mask++) {
    if (dp[mask] === -1) continue;

    const order = popcount(mask) + 1;

    for (let index = 0; index < n; index++) {
      if ((mask >> index) & 1) continue;

      const need = needs[index];

      if ((need & mask) !== need) continue;

      const nextMask = mask | (1 << index);
      const val = score[index] * order;

      dp[nextMask] = Math.max(dp[mask] + val, dp[nextMask]);
    }
  }

  return dp[MAX_MASK - 1];
};

function popcount(x) {
  let result = 0;

  while (x) {
    x &= x - 1;
    result += 1;
  }

  return result;
}
