/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
const Cashier = function (n, discount, products, prices) {
  this.productMap = new Map();
  this.n = n;
  this.seq = 0;
  this.discount = (100 - discount) / 100;

  for (let index = 0; index < products.length; index++) {
    this.productMap.set(products[index], prices[index]);
  }
};

/**
 * @param {number[]} product
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function (product, amount) {
  let result = 0;

  this.seq += 1;

  for (let index = 0; index < product.length; index++) {
    const price = this.productMap.get(product[index]);

    result += price * amount[index];
  }

  if (this.seq === this.n) {
    this.seq = 0;
    result *= this.discount;
  }

  return result;
};

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */
