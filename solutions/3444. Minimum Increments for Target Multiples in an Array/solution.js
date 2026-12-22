/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
const minimumIncrements = function (nums, target) {
  const m = target.length;
  const MAX_MASK = 1 << m;
  const lcmMap = new Map();

  const getSubset = mask => {
    const subset = [];

    for (let index = 0; index < m; index++) {
      if (mask & (1 << index)) {
        subset.push(target[index]);
      }
    }

    return subset;
  };

  for (let mask = 1; mask < MAX_MASK; mask++) {
    const subset = getSubset(mask);

    lcmMap.set(mask, getLcm(subset));
  }

  let dp = Array.from({ length: MAX_MASK }, () => Number.MAX_SAFE_INTEGER);

  dp[0] = 0;

  for (const num of nums) {
    const costMap = new Map();
    const nextDp = [...dp];

    for (const [mask, lcm] of lcmMap) {
      const remainder = num % lcm;
      const cost = remainder ? lcm - remainder : 0;

      if (cost < 0) continue;

      costMap.set(mask, cost);
    }

    for (let prevMask = 0; prevMask < MAX_MASK; prevMask++) {
      for (const [mask, cost] of costMap) {
        const nextMask = prevMask | mask;
        const nextCost = dp[prevMask] + cost;

        nextDp[nextMask] = Math.min(nextCost, nextDp[nextMask]);
      }
    }

    dp = nextDp;
  }

  return dp[MAX_MASK - 1] === Number.MAX_SAFE_INTEGER ? -1 : dp[MAX_MASK - 1];
};

function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function getLcm(nums) {
  let result = 1;

  for (const num of nums) {
    result = lcm(result, num);
  }

  return result;
}
