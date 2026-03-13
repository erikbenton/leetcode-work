// https://leetcode.com/problems/longest-substring-without-repeating-characters/description/

function lengthOfLongestSubstring(s: string): number {
  if (s.length === 0) return 0;

  let max = 0;
  let currentMax = 0;
  let start = 0;
  let index = 0;

  const letterIndices = new Map<string, number>(); 

  while (index < s.length) {
    const letter= s[index];
    const prevIndex = letterIndices.get(letter);
    if (prevIndex === undefined) {
      currentMax++;
      letterIndices.set(letter, index);
    } else {
      const newStart = prevIndex + 1;
      start = newStart > start ? newStart : start;
      currentMax = index - start + 1;
      letterIndices.set(letter, index);
    }
    index++;
    max = currentMax > max ? currentMax : max;
  }

  return max;
};

console.log(lengthOfLongestSubstring('aabbba'));
console.log(lengthOfLongestSubstring('pwwkew'));
console.log(lengthOfLongestSubstring('tmmzuxt'));