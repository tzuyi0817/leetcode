/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
const nthUglyNumber = function (n, a, b, c) {
  const lcmAB = lcm(a, b);
  const lcmBC = lcm(b, c);
  const lcmAC = lcm(a, c);
  const lcmABC = lcm(lcmAB, c);
  let left = Math.min(a, b, c);
  let right = Number.MAX_SAFE_INTEGER;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const total = getCount([a, b, c], mid);
    const dup1 = getCount([lcmAB, lcmBC, lcmAC], mid);
    const dup2 = getCount([lcmABC], mid);
    const nth = total - dup1 + dup2;

    nth >= n ? (right = mid - 1) : (left = mid + 1);
  }

  return left;
};

function getCount(values, target) {
  return values.reduce((count, val) => {
    return count + Math.floor(target / val);
  }, 0);
}

function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
