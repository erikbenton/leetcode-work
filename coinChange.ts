// https://leetcode.com/problems/coin-change/

function coinChange(coins: number[], amount: number): number {
  if (amount === 0) return 0;

  const coinPurse: number[][] = []
  const seen = new Array(amount).fill(false);
  coinPurse.push([amount, 0]);

  while (coinPurse.length > 0) {
    const [newAmount, coinCount] = coinPurse.shift()!;

    for (const coin of coins) {
      const updatedAmount = newAmount - coin;
      if (updatedAmount === 0) return coinCount + 1;
      if (updatedAmount > 0 && !seen[updatedAmount]) {
        coinPurse.push([updatedAmount, coinCount + 1])
        seen[updatedAmount] = true;
      }
    }
  }

  return -1;
};

console.log(coinChange([1, 2, 5], 11))
console.log(coinChange([186,419,83,408], 6249))