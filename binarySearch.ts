// https://leetcode.com/problems/binary-search/description/

function search(nums: number[], target: number): number {
  if (nums.length === 0) return -1;

  const result = binarySearch(nums, 0, nums.length, target)

  return result !== null ? result : -1;
};

function binarySearch(nums: number[], left: number, right: number, target: number): number | null {
  const mid = Math.floor(((right - left) / 2)) + left;
  //console.log(mid)

  if (nums[mid] === target) {
    return mid;
  } else if (nums[mid] < target) {
    left = mid + 1;
  } else {
    right = mid - 1;
  }

  if (left > right) {
    return null;
  }

  return binarySearch(nums, left, right, target);
}

console.log(search([-1, 0, 3, 5, 9, 12], 9))
console.log(search([-1, 0, 3, 5, 9, 12], 2))
console.log(search([5], 5))