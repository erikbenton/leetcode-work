// https://leetcode.com/problems/majority-element/description/

function majorityElement(nums: number[]): number {
  const numCount = new Map<number, number>();
  for (let num of nums) {
    const entry = numCount.get(num);
    numCount.set(num, (entry ?? 0) + 1);
  }
  const max = Array.from(numCount).reduce((acc, curr) => curr[1] > acc[1] ? curr : acc, [0,0]);

  return max[0];
};