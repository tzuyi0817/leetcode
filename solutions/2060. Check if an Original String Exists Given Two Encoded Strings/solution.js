/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
const possiblyEquals = function (s1, s2) {
  const n1 = s1.length;
  const n2 = s2.length;
  const dp = Array.from({ length: n1 + 1 }, () => {
    return new Array(n2 + 1).fill('').map(() => new Map());
  });

  const isPossible = (a, b, padding) => {
    if (a === n1 && b === n2) return padding === 0;

    if (dp[a][b].has(padding)) return dp[a][b].get(padding);

    if (a < n1 && isNumber(s1[a])) {
      const next = findNextLetter(s1, a);
      const str = s1.slice(a, next);
      const nums = getCandidates(str);

      for (const num of nums) {
        if (isPossible(next, b, padding + num)) {
          dp[a][b].set(padding, true);

          return true;
        }
      }
    } else if (padding < 0) {
      if (a < n1 && isPossible(a + 1, b, padding + 1)) {
        dp[a][b].set(padding, true);

        return true;
      }
    } else if (b < n2 && isNumber(s2[b])) {
      const next = findNextLetter(s2, b);
      const str = s2.slice(b, next);
      const nums = getCandidates(str);

      for (const num of nums) {
        if (isPossible(a, next, padding - num)) {
          dp[a][b].set(padding, true);

          return true;
        }
      }
    } else if (padding > 0) {
      if (b < n2 && isPossible(a, b + 1, padding - 1)) {
        dp[a][b].set(padding, true);

        return true;
      }
    } else if (a < n1 && b < n2 && s1[a] === s2[b] && isPossible(a + 1, b + 1, padding)) {
      dp[a][b].set(padding, true);

      return true;
    }

    dp[a][b].set(padding, false);

    return false;
  };

  return isPossible(0, 0, 0);
};

function isNumber(char) {
  return Number.isInteger(Number(char));
}

function findNextLetter(s, index) {
  const n = s.length;

  while (index < n && isNumber(s[index])) {
    index += 1;
  }

  return index;
}

function getCandidates(str) {
  const n = str.length;
  const candidates = new Set([Number(str)]);
  const [a, b, c] = str.split('', 3);
  const numA = Number(a);
  const numB = Number(b);

  if (n === 2) {
    candidates.add(numA + numB);
  } else if (n === 3) {
    const numC = Number(c);

    candidates.add(numA + numB + numC);
    candidates.add(Number(`${a}${b}`) + numC);
    candidates.add(numA + Number(`${b}${c}`));
  }

  return candidates;
}
