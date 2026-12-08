/**
 * @param {number[]} nums
 * @return {number}
 */
const maxSubarraySum = function (nums) {
  const n = nums.length;
  const countMap = new Map();
  const minPrefixRemovalMap = new Map();
  let prefix = 0;
  let minPrefix = 0;
  let modifiedMinPrefix = 0;
  let result = Math.max(...nums);

  for (let index = 0; index < n; index++) {
    const num = nums[index];

    prefix += num;
    result = Math.max(prefix - modifiedMinPrefix, result);

    if (num < 0) {
      const count = (countMap.get(num) ?? 0) + 1;
      const prev = minPrefixRemovalMap.get(num) ?? 0;
      const current = count * num;
      const minPrev = Math.min(prev, minPrefix) + num;

      countMap.set(num, count);
      modifiedMinPrefix = Math.min(current, minPrev, modifiedMinPrefix);
      minPrefixRemovalMap.set(num, minPrev);
    }

    minPrefix = Math.min(prefix, minPrefix);
  }

  return result;
};
