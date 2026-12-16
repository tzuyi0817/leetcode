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
