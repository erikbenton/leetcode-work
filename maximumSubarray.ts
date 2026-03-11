// https://leetcode.com/problems/maximum-subarray/description/

function maxSubArray(nums: number[]): number {
  let max = nums[0];
  let current = 0;

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    current += num;
    if (current > max) {
      max = current;
    }

    if (current < 0) {
      current = 0;
    }
  }

  return max;
};