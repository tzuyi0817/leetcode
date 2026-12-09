/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
const matchReplacement = function (s, sub, mappings) {
  const n = s.length;
  const m = sub.length;
  const mappingMap = new Map();

  for (const [oldChar, newChar] of mappings) {
    if (!mappingMap.has(newChar)) {
      mappingMap.set(newChar, new Set());
    }

    mappingMap.get(newChar).add(oldChar);
  }

  const isMatching = start => {
    for (let index = 0; index < m; index++) {
      const current = s[start + index];
      const target = sub[index];
      const candidates = mappingMap.get(current);

      if (current !== target && !candidates?.has(target)) {
        return false;
      }
    }

    return true;
  };

  for (let index = 0; index <= n - m; index++) {
    if (isMatching(index)) return true;
  }

  return false;
};
