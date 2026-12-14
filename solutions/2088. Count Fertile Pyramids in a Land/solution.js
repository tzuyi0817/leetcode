/**
 * @param {number[][]} grid
 * @return {number}
 */
const countPyramids = function (grid) {
  const reversedGrid = grid.map(row => row.toReversed()).toReversed();

  return getPyramidsCount(grid) + getPyramidsCount(reversedGrid);
};

function getPyramidsCount(land) {
  const m = land.length;
  const n = land[0].length;
  let dp = new Array(n).fill(0);
  let result = 0;

  for (let row = 0; row < m; row++) {
    const nextDp = new Array(n).fill(0);

    for (let col = 0; col < n; col++) {
      if (!land[row][col]) continue;

      const prevLeft = dp[col - 1] ?? 0;
      const prevCenter = dp[col];
      const prevRight = dp[col + 1] ?? 0;
      const minPrev = Math.min(prevLeft, prevCenter, prevRight);

      nextDp[col] = minPrev + 1;
      result += minPrev;
    }

    dp = nextDp;
  }

  return result;
}
