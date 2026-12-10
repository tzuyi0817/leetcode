/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
const arrayChange = function (nums, operations) {
  const n = nums.length;
  const m = operations.length;
  const replaceMap = new Map();

  for (let index = m - 1; index >= 0; index--) {
    const [from, to] = operations[index];

    if (replaceMap.has(to)) {
      const replaceNum = replaceMap.get(to);

      replaceMap.set(from, replaceNum);
    } else {
      replaceMap.set(from, to);
    }
  }

  for (let index = 0; index < n; index++) {
    const num = nums[index];

    if (replaceMap.has(num)) {
      nums[index] = replaceMap.get(num);
    }
  }

  return nums;
};
