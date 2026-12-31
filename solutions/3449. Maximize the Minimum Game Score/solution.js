/**
 * @param {number[]} points
 * @param {number} m
 * @return {number}
 */
const maxScore = function (points, m) {
  const n = points.length;
  let left = 0;
  let right = points[0] * Math.ceil(m / 2);

  const isValid = minScore => {
    let preMoves = 0;
    let totalMoves = 0;

    for (let index = 0; index < n; index++) {
      const point = points[index];
      const required = Math.ceil(minScore / point);
      const moves = Math.max(0, required - preMoves);

      if (moves) {
        totalMoves += moves * 2 - 1;
        preMoves = moves - 1;
      } else if (index < n - 1) {
        totalMoves += 1;
        preMoves = 0;
      }

      if (totalMoves > m) return false;
    }

    return true;
  };

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    isValid(mid) ? (left = mid + 1) : (right = mid - 1);
  }

  return Math.max(0, right);
};
