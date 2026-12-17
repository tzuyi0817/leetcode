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
