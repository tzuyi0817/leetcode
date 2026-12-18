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
