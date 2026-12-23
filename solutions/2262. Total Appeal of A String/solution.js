/**
 * @param {string} s
 * @return {number}
 */
const appealSum = function (s) {
  const n = s.length;
  const lastSeenMap = new Map();
  let dp = 0;
  let result = 0;

  for (let index = 0; index < n; index++) {
    const char = s[index];
    const prev = lastSeenMap.get(char) ?? -1;

    dp += index - prev;
    result += dp;
    lastSeenMap.set(char, index);
  }

  return result;
};
