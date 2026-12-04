/**
 * @param {string} s
 * @param {number} numOps
 * @return {number}
 */
const minLength = function (s, numOps) {
  const n = s.length;
  let left = 1;
  let right = n;

  const getMinOps = len => {
    if (len === 1) {
      let result = 0;

      for (let index = 0; index < n; index++) {
        if (s[index] !== String(index % 2)) {
          result += 1;
        }
      }

      return Math.min(n - result, result);
    }

    let result = 0;
    let runningLen = 1;

    const getOps = () => Math.floor(runningLen / (len + 1));

    for (let index = 1; index < n; index++) {
      if (s[index] === s[index - 1]) {
        runningLen += 1;
      } else {
        result += getOps();
        runningLen = 1;
      }
    }

    return result + getOps();
  };

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    getMinOps(mid) <= numOps ? (right = mid - 1) : (left = mid + 1);
  }

  return left;
};
