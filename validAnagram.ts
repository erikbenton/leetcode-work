// https://leetcode.com/problems/valid-anagram/description/

function isAnagram(s: string, t: string): boolean {

  const letterCount = new Map<string, number>();

  for (let char of s) {
    const entry = letterCount.get(char);
    if (entry !== undefined) {
      letterCount.set(char, entry + 1);
    } else {
      letterCount.set(char, 1);
    }
  }

  for (let char of t) {
    const entry = letterCount.get(char);
    if (entry === 0 || entry === undefined) {
      return false;
    }

    letterCount.set(char, entry - 1);
  }

  const letterCounts = letterCount.values();

  for (let count of letterCounts) {
    if (count !== 0) {
      return false;
    }
  }

  return true;
};