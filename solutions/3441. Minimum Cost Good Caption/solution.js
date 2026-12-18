/**
 * @param {string} caption
 * @return {string}
 */
const minCostGoodCaption = function (caption) {
  const n = caption.length;

  if (n < 3) return '';

  const BASE_CODE = 'a'.charCodeAt(0);
  const lastCode = caption.at(-1).charCodeAt(0) - BASE_CODE;
  const dp = Array.from({ length: n }, () => {
    return new Array(26).fill('').map(() => {
      return new Array(3).fill(Number.MAX_SAFE_INTEGER);
    });
  });

  for (let code = 0; code < 26; code++) {
    dp[n - 1][code][0] = Math.abs(code - lastCode);
  }

  let minCost = Number.MAX_SAFE_INTEGER;

  for (let index = n - 2; index >= 0; index--) {
    const currentCode = caption[index].charCodeAt(0) - BASE_CODE;
    let nextMinCost = Number.MAX_SAFE_INTEGER;

    for (let code = 0; code < 26; code++) {
      const cost = Math.abs(code - currentCode);
      const prevCost = dp[index + 1][code];

      dp[index][code][0] = cost + minCost;
      dp[index][code][1] = cost + prevCost[0];
      dp[index][code][2] = cost + Math.min(prevCost[1], prevCost[2]);
      nextMinCost = Math.min(dp[index][code][2], nextMinCost);
    }

    minCost = nextMinCost;
  }

  let code = getNextCode(dp, 0, minCost);

  const result = [code, code, code];
  let cost = minCost;

  for (let index = 0; index < 3; index++) {
    cost -= appendCodeCost(caption[index], code, BASE_CODE);
  }

  let index = 3;

  while (index < n) {
    const nextCode = getNextCode(dp, index, cost);
    const isValidCode = Math.min(...dp[index][code]) <= cost;

    if ((nextCode !== null && nextCode < code) || !isValidCode) {
      cost -= appendCodeCost(caption[index], nextCode, BASE_CODE);
      cost -= appendCodeCost(caption[index + 1], nextCode, BASE_CODE);
      cost -= appendCodeCost(caption[index + 2], nextCode, BASE_CODE);
      code = nextCode;
      result.push(code, code, code);
      index += 3;
    } else {
      cost -= appendCodeCost(caption[index], code, BASE_CODE);
      result.push(code);
      index += 1;
    }
  }

  return result.map(code => String.fromCharCode(code + BASE_CODE)).join('');
};

function getNextCode(dp, index, cost) {
  for (let code = 0; code < 26; code++) {
    if (dp[index][code][2] === cost) {
      return code;
    }
  }

  return null;
}

function appendCodeCost(char, code, baseCode) {
  const charCode = char.charCodeAt(0) - baseCode;

  return Math.abs(charCode - code);
}
