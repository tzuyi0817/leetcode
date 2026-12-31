/**
 * @param {number[][]} edges
 * @return {number}
 */
const findCenter = function (edges) {
  const [u, v] = edges[0];

  if (edges[1].includes(u)) return u;

  return v;
};
