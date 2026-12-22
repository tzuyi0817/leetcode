/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
const minDeletion = function (s, k) {
  const charMap = new Map();

  for (const char of s) {
    const count = charMap.get(char) ?? 0;

    charMap.set(char, count + 1);
  }

  if (charMap.size <= k) return 0;

  const counts = [...charMap.values()].toSorted((a, b) => a - b);
  const removeCount = charMap.size - k;
  let result = 0;

  for (let index = 0; index < removeCount; index++) {
    result += counts[index];
  }

  return result;
};
