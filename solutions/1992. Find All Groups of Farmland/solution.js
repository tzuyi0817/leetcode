/**
 * @param {number[][]} land
 * @return {number[][]}
 */
const findFarmland = function (land) {
  const m = land.length;
  const n = land[0].length;
  const result = [];

  const dfs = (row, col) => {
    if (row < 0 || col < 0 || row >= m || col >= n) {
      return { row: -1, col: -1 };
    }

    if (land[row][col] !== 1) {
      return { row: -1, col: -1 };
    }

    land[row][col] = 0;

    const bottom = dfs(row + 1, col);
    const right = dfs(row, col + 1);
    const maxRow = Math.max(row, bottom.row, right.row);
    const maxCol = Math.max(col, bottom.col, right.col);

    return { row: maxRow, col: maxCol };
  };

  for (let row = 0; row < m; row++) {
    for (let col = 0; col < n; col++) {
      if (land[row][col] === 1) {
        const rightBottom = dfs(row, col);

        result.push([row, col, rightBottom.row, rightBottom.col]);
      }
    }
  }

  return result;
};
