/**
 * @param {number[]} nums
 * @return {number}
 */
const minimumAverageDifference = function (nums) {
  const n = nums.length;
  const sum = nums.reduce((total, num) => total + num);
  let prefixSum = 0;
  let minDiff = Number.MAX_SAFE_INTEGER;
  let result = -1;

  for (let index = 0; index < n; index++) {
    prefixSum += nums[index];

    const suffixSum = sum - prefixSum;
    const suffixLen = Math.max(n - index - 1, 1);
    const prefixAverage = Math.floor(prefixSum / (index + 1));
    const suffixAverage = Math.floor(suffixSum / suffixLen);
    const diff = Math.abs(prefixAverage - suffixAverage);

    if (diff < minDiff) {
      minDiff = diff;
      result = index;
    }
  }

  return result;
};
