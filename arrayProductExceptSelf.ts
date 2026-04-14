// https://leetcode.com/problems/product-of-array-except-self/description/

function productExceptSelf(nums: number[]): number[] {

  const prefixes: number[] = [1];
  let suffixes: number[] = [1];
  const res: number[] = [];

  let currentPrefix = 1;
  for (let i = 0; i < nums.length; i++) {
    currentPrefix = currentPrefix * nums[i];
    prefixes.push(currentPrefix);
  }

  let currentSuffix = 1;
  for (let i = nums.length - 1; i > -1; i--) {
    currentSuffix *= nums[i];
    suffixes.push(currentSuffix);
  }

  suffixes = suffixes.reverse();

  for (let i = 0; i < nums.length; i++) {
    res.push(prefixes[i] * suffixes[i + 1]);
  }

  return res;
};

console.log(productExceptSelf([1,2,3,4]));