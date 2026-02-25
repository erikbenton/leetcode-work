// https://leetcode.com/problems/valid-parentheses/description/

function isValid(s: string): boolean {
  const stack: string[] = [];
  const parenMap = new Map<string, string>();
  parenMap.set('(', ')');
  parenMap.set('[', ']');
  parenMap.set('{', '}');

  for (let i = 0; i < s.length; i++) {
    const currChar = s[i];
    if (currChar === '{' ||
      currChar === '(' ||
      currChar === '[') {
      stack.push(currChar);
    } else if (currChar === '}' ||
      currChar === ')' ||
      currChar === ']') {
      const mruParen = stack.pop() ?? '';
      if (parenMap.get(mruParen) !== currChar) {
        return false;
      }
    }
  }

  return stack.length === 0;
};