/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
const distanceSum = function (m, n, k) {
  const MODULO = BigInt(10 ** 9 + 7);
  const M = BigInt(m);
  const N = BigInt(n);
  const K = BigInt(k);
  const rowDistance = (N * N * getDistanceSum(M, MODULO)) % MODULO;
  const colDistance = (M * M * getDistanceSum(N, MODULO)) % MODULO;
  const ways = nCk(M * N - 2n, K - 2n, MODULO);

  return Number(((rowDistance + colDistance) * ways) % MODULO);
};

function getDistanceSum(n, mod) {
  let result = 0n;

  for (let index = 1n; index < n; index++) {
    result = (result + index * (n - index)) % mod;
  }

  return result;
}

function nCk(n, k, mod) {
  let result = 1n;

  for (let index = 1n; index <= k; index++) {
    result = (result * (n - index + 1n)) % mod;
    result = (result * modPow(index, mod - 2n, mod)) % mod;
  }

  return result;
}

function modPow(base, exp, mod) {
  let result = 1n;

  while (exp) {
    if (exp % 2n) {
      result = (result * base) % mod;
    }

    exp /= 2n;
    base = (base * base) % mod;
  }

  return result;
}
