// https://leetcode.com/problems/contains-duplicate/description/

function containsDuplicate(nums: number[]): boolean {
  const numCount = new Map<number, number>();

  for (let num of nums) {
    const entry = numCount.get(num) ?? 0;
    if (entry > 0) {
      return true;
    }
    numCount.set(num, entry + 1);
  }

  const counts = numCount.keys;
  console.log(counts.length);
  return numCount.size !== nums.length;
};

console.log(containsDuplicate([1,2,3,4]));