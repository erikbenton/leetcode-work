// https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/

function twoSum2(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left + 1, right + 1];
    }

    if (sum < target) left += 1;
    if (sum > target) right -= 1;
  }

  return [-1, -1];
}

const arr = [1, 2, 3, 4];
console.log(twoSum2(arr, 3));