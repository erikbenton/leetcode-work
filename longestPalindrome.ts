// https://leetcode.com/problems/longest-palindrome/description/

function longestPalindrome2(s: string): number {
  let hasOddNumber = false;
  const letterCount = new Map<string, number>();
  for (let letter of s) {
    const entry = letterCount.get(letter);
    letterCount.set(letter, (entry ?? 0) + 1);
  }
  const palindromeLength = Array.from(letterCount).reduce((acc: number, curr) => {
    if (curr[1] % 2) {
      hasOddNumber = true;
    }

    acc += curr[1] - (curr[1] % 2);
    return acc;
  }, 0);

  return hasOddNumber ? palindromeLength + 1 : palindromeLength;
};