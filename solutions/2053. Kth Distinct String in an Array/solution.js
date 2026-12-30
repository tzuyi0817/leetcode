/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = function (arr, k) {
  const countMap = new Map();
  let nth = 0;

  for (const str of arr) {
    const count = countMap.get(str) ?? 0;

    countMap.set(str, count + 1);
  }

  for (const [str, count] of countMap) {
    if (count > 1) continue;

    nth += 1;

    if (nth === k) return str;
  }

  return '';
};
