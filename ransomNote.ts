// https://leetcode.com/problems/ransom-note/description/

function canConstruct(ransomNote: string, magazine: string): boolean {
  const letterCount = new Map<string, number>();
  for (let letter of ransomNote) {
    const entry = letterCount.get(letter);
    letterCount.set(letter, entry ? entry + 1 : 1);
  }

  for (let letter of magazine) {
    const entry = letterCount.get(letter);
    if (entry) {
      letterCount.set(letter, entry - 1);
    }
  }

  for (let value of letterCount.values()) {
    if (value) {
      return false;
    }
  }

  return true;
};

console.log(canConstruct('aa', 'aab'));