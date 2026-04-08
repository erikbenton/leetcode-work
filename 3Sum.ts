// https://leetcode.com/problems/3sum/description/

function threeSum(nums: number[]): number[][] {
  const res: number[][] = [];
  const sortedNums = nums.sort((a,b) => a-b);
  for (let i = 0; i < sortedNums.length; i++) {
    const num = sortedNums[i];
    const newTarget = -1 * num;
    const sums = twoSumSorted(sortedNums, newTarget, i + 1, sortedNums.length - 1);
    if (sums.length) {
      const newSums = sums.map(s => [num, ...s]);
      res.push(...newSums);
    }
    while(sortedNums[i + 1] === num) {
      i++;
    }
  }

  return res;
};

function twoSumSorted(numbers: number[], target: number, start: number, end: number): number[][] {
  let left = start;
  let right = end;

  const results: number[][] = [];

  while (left < right) {
    const leftNum = numbers[left];
    const rightNum = numbers[right];
    const sum = leftNum + rightNum;
    if (sum === target) {
      results.push([leftNum, rightNum]);
      while (left < right && numbers[left] === leftNum) {
        left++;
      }
    } else {
      if (sum < target) {
        left += 1;
      } else {
        right -= 1;
      }
    }
  }

  return results;
}

console.log(threeSum([-1,0,1,2,-1,-4]));