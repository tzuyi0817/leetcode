/**
 * @param {string} hamsters
 * @return {number}
 */
const minimumBuckets = function (hamsters) {
  const n = hamsters.length;
  let prevFeed = null;
  let result = 0;

  for (let index = 0; index < n; index++) {
    const val = hamsters[index];

    if (val !== 'H') continue;

    const prev = hamsters[index - 1];
    const next = hamsters[index + 1];

    if ((prev === 'H' || !prev) && (next === 'H' || !next)) {
      return -1;
    }

    if (prevFeed === index - 1) continue;

    prevFeed = next === '.' ? index + 1 : index - 1;
    result += 1;
  }

  return result;
};
