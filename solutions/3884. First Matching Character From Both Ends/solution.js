/**
 * @param {string} s
 * @return {number}
 */
const firstMatchingIndex = function (s) {
  const n = s.length;

  for (let index = 0; index < Math.ceil(n / 2); index++) {
    if (s[index] === s[n - index - 1]) {
      return index;
    }
  }

  return -1;
};
