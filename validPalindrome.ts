function isPalindrome(s: string): boolean {
  let left = 0;
  let right = s.length - 1;

  // const cleaned = s.split('').filter(c => c.match(/[^_\W]/)).map(c => c.toLocaleLowerCase());
  // console.log(cleaned);

  while (left < right) {
    if (!s[left].match(/[^_\W]/)) {
      left += 1;
    } else if (!s[right].match(/[^_\W]/)) {
      right -= 1;
    }
    else if (s[left].toLocaleLowerCase() === s[right].toLocaleLowerCase()) {
      left += 1;
      right -= 1;
    } else {
      return false;
    }
  }

  return true;
};

console.log(isPalindrome(''));
console.log(isPalindrome('racecar'));
console.log(isPalindrome('racefar'));
console.log(isPalindrome('A man, a plan, a canal: Panama'));
console.log(isPalindrome('0P'));
console.log(isPalindrome('ab_a'));