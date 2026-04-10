// https://leetcode.com/problems/course-schedule/



function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const courseReq: number[][] = new Array(numCourses).fill([]);
  
  for (const [course, requirement] of prerequisites) {
    courseReq[course] = courseReq[course].concat(requirement);
  }

  const visited: ('empty' | 'visiting' | 'visited')[] = new Array(numCourses).fill('empty');
  for (let i = 0; i < courseReq.length; i++) {
    const possible = prereqsArePossible(i, courseReq, visited);
    if (!possible) return false;
    visited[i] ='visited';
  }

  return true;
}

function prereqsArePossible(course: number, courseReq: number[][], visited: ('empty' | 'visiting' | 'visited')[]): boolean {
  if (visited[course] === 'visiting') return false;
  if (visited[course] === 'visited') return true;
  
  visited[course] = 'visiting';
  
  const prereqs = courseReq[course];
  
  for (const prereq of prereqs) {
    const possible = prereqsArePossible(prereq, courseReq, visited);
    if (!possible) return false;
  }

  visited[course] = 'visited';

  return true;
}

console.log(canFinish(2, [[1, 0]]));
console.log(canFinish(2, [[1, 0], [0, 1]]));
console.log(canFinish(3, [[1, 0], [1, 2], [0, 1]]));
