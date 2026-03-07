// https://leetcode.com/problems/climbing-stairs/

function climbStairs(n: number): number {
  const stepCounts = new Array(n + 1).fill(0);
  stepCounts[1] = 1;
  stepCounts[2] = 2;
  stepCounts[3] = 3;
  return calcSteps(n, stepCounts);
};

function calcSteps(steps: number, counts: number[]): number {
  if (counts[steps]) {
    return counts[steps];
  }

  const stepCount = calcSteps(steps - 1, counts) + calcSteps(steps - 2, counts);
  counts[steps] = stepCount;
  return stepCount;
}

console.log(climbStairs(5));