/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
const smallestStringWithSwaps = function (s, pairs) {
  const BASE_CODE = 'a'.charCodeAt(0);
  const n = s.length;
  const uf = new UnionFind(n);
  const groupMap = new Map();
  let result = '';

  for (const [a, b] of pairs) {
    uf.union(a, b);
  }

  for (let index = 0; index < n; index++) {
    const group = uf.find(index);
    const code = s[index].charCodeAt(0) - BASE_CODE;

    if (!groupMap.has(group)) {
      const counts = new Array(26).fill(0);

      groupMap.set(group, { counts, anchor: 0 });
    }

    const { counts } = groupMap.get(group);

    counts[code] += 1;
  }

  for (let index = 0; index < n; index++) {
    const group = uf.find(index);
    const item = groupMap.get(group);

    while (item.anchor < 26 && !item.counts[item.anchor]) {
      item.anchor += 1;
    }

    result += String.fromCharCode(item.anchor + BASE_CODE);
    item.counts[item.anchor] -= 1;
  }

  return result;
};

class UnionFind {
  constructor(n) {
    this.groups = Array.from({ length: n }, (_, index) => index);
    this.ranks = Array.from({ length: n }, () => 0);
  }

  find(x) {
    if (this.groups[x] === x) return x;

    this.groups[x] = this.find(this.groups[x]);

    return this.groups[x];
  }

  union(x, y) {
    const groupX = this.find(x);
    const groupY = this.find(y);

    if (groupX === groupY) return false;

    if (this.ranks[groupX] > this.ranks[groupY]) {
      this.groups[groupY] = groupX;
    } else if (this.ranks[groupX] < this.ranks[groupY]) {
      this.groups[groupX] = groupY;
    } else {
      this.groups[groupY] = groupX;
      this.ranks[groupX] += 1;
    }

    return true;
  }
}
