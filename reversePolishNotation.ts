// https://leetcode.com/problems/evaluate-reverse-polish-notation/description/

function evalRPN(tokens: string[]): number {
  const numbers: number[] = [];

  for (const entry of tokens) {
    if (entry === '+' || entry === '-' || entry === '/' || entry === '*') {
      const right = numbers.pop();
      const left = numbers.pop();
      if (left === undefined) {
        throw new Error('no left number')
      }
      if (right === undefined) {
        throw new Error('no right number')
      }
      numbers.push(calculcate(left, entry, right));
    } else {
      numbers.push(parseInt(entry));
    }
  }
  return numbers[0];
};

function calculcate(left: number, operator: ('+' | '-' | '/' | '*'), right: number): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return Math.floor(left * right);
    case '/':
      return (~~(left/right));
    default:
      throw new Error('Calculation failed');
  };
}

console.log(evalRPN(["10","6","9","3","+","-11","*","/","*","17","+","5","+"]));
console.log(evalRPN(["4","3","-"]));