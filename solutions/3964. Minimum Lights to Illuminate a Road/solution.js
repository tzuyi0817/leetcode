/**
 * @param {number[]} lights
 * @return {number}
 */
const minLights = function (lights) {
  const n = lights.length;
  const diffs = Array.from({ length: n + 1 }, () => 0);

  for (let index = 0; index < n; index++) {
    const v = lights[index];

    if (!v) continue;

    const left = Math.max(0, index - v);
    const right = Math.min(n, index + v + 1);

    diffs[left] += 1;
    diffs[right] -= 1;
  }

  let illuminates = 0;
  let unilluminated = 0;
  let result = 0;

  for (let index = 0; index < n; index++) {
    illuminates += diffs[index];

    if (illuminates) {
      result += Math.ceil(unilluminated / 3);
      unilluminated = 0;
    } else {
      unilluminated += 1;
    }
  }

  return result + Math.ceil(unilluminated / 3);
};
