/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
const canMakeSubsequence = function (s, t) {
  const n = s.length;
  const m = t.length;

  if (n > m) return false;

  if (n === 1) return true;

  const suffix = Array.from({ length: m + 1 }, () => 0);
  let prefix = 0;

  for (let index = m - 1; index >= 0; index--) {
    const prev = suffix[index + 1];
    const isMatching = s[n - prev - 1] === t[index];

    suffix[index] = prev + (isMatching ? 1 : 0);
  }

  for (let index = 0; index < m; index++) {
    if (prefix + suffix[index + 1] + 1 >= n) {
      return true;
    }

    prefix += s[prefix] === t[index] ? 1 : 0;
  }

  return false;
};
