// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

function maxProfit(prices: number[]): number {
  let max = 0;
  let min = prices[0];

  for (let i = 1; i < prices.length; i++) {
    if (min > prices[i]) {
      min = prices[i];
    } else {
      const diff = prices[i] - min;
      max = diff > max ? diff : max;
    }
  }

  return max;
};