/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
const maximumWeight = function (intervals) {
  const n = intervals.length;
  const indexedIntervals = intervals.map((interval, index) => {
    return { interval, index };
  });
  const dp = Array.from({ length: n }, () => new Array(5).fill(null));

  indexedIntervals.sort((a, b) => {
    return a.interval[0] - b.interval[0] || a.index - b.index;
  });

  const findFirstGreater = (index, target) => {
    let left = index;
    let right = n - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const l = indexedIntervals[mid].interval[0];

      l > target ? (right = mid - 1) : (left = mid + 1);
    }

    return left;
  };

  const pickLexSmallest = (a, b) => {
    const len = Math.min(a.length, b.length);

    for (let index = 0; index < len; index++) {
      if (a[index] === b[index]) continue;

      return a[index] < b[index] ? a : b;
    }

    return a.length < b.length ? a : b;
  };

  const getMaxScore = (index, picks) => {
    if (picks === 4 || index >= n) return { score: 0, indices: [] };

    if (dp[index][picks]) return dp[index][picks];

    const { interval, index: i } = indexedIntervals[index];
    const r = interval[1];
    const weight = interval[2];
    const next = findFirstGreater(index + 1, r);
    const skip = getMaxScore(index + 1, picks);
    const skipIndices = skip.indices;
    const pick = getMaxScore(next, picks + 1);
    const pickScore = weight + pick.score;
    const pickIndices = [i, ...pick.indices].toSorted((a, b) => a - b);
    let result = null;

    if (skip.score > pickScore) {
      result = { score: skip.score, indices: skipIndices };
    } else if (skip.score < pickScore) {
      result = { score: pickScore, indices: pickIndices };
    } else {
      const indices = pickLexSmallest(skipIndices, pickIndices);

      result = { score: pickScore, indices };
    }

    dp[index][picks] = result;

    return result;
  };

  return getMaxScore(0, 0).indices;
};
