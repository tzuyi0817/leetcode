/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
const minMaxSubarraySum = function (nums, k) {
  const n = nums.length;
  const { prev: prevG, next: nextG } = getPrevNext(nums, (a, b) => a < b);
  const { prev: prevL, next: nextL } = getPrevNext(nums, (a, b) => a > b);

  const getSubSum = (prev, next) => {
    let sum = 0;

    for (let index = 0; index < n; index++) {
      const left = Math.min(k, index - prev[index]);
      const right = Math.min(k, next[index] - index);
      const total = left * right;
      const extra = Math.max(0, left + right - 1 - k);

      sum += (left * right - (extra * (extra + 1)) / 2) * nums[index];
    }

    return sum;
  };

  return getSubSum(prevG, nextG) + getSubSum(prevL, nextL);
};

function getPrevNext(nums, compare) {
  const n = nums.length;
  const prev = Array.from({ length: n }, () => -1);
  const next = Array.from({ length: n }, () => n);
  const stack = [];

  for (let index = 0; index < n; index++) {
    const num = nums[index];

    while (stack.length && compare(nums[stack.at(-1)], num)) {
      const prevIndex = stack.pop();

      next[prevIndex] = index;
    }

    if (stack.length) {
      prev[index] = stack.at(-1);
    }

    stack.push(index);
  }

  return { prev, next };
}
