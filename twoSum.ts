// https://leetcode.com/problems/two-sum/description/

function twoSum(nums: number[], target: number): number[] {

  const calculatedTargetIndexMap = new Map<number, number>();

  for (let index = 0; index < nums.length; index++) {
    const num = nums[index];
    const newTarget = target - num;
    const newIndex: number | undefined = calculatedTargetIndexMap.get(newTarget);

    if (newIndex !== undefined) {
      return [index, newIndex];
    } else {
      calculatedTargetIndexMap.set(num, index);
    }
  }

  return [-1, -1];
};

console.log(twoSum([2, 7, 11, 15], 9));