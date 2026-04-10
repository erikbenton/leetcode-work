// https://leetcode.com/problems/course-schedule/

function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const courseReq = new Map<number, number[]>();

  for (const [course, requirement] of prerequisites) {
    courseReq.set(course, (courseReq.get(course) ?? []).concat(requirement));
  }

  const courses = courseReq.keys();

  for (const course of courses) {
    const visited = new Map<number, boolean>();
    const possible = prereqsArePossible(course, courseReq, visited);
    if (!possible) return false;
    courseReq.delete(course);
  }

  return true;
}

function prereqsArePossible(course: number | undefined, courseReq: Map<number, number[]>, visited: Map<number, boolean>): boolean {
  if (course === undefined) return true;
  if (visited.get(course)) return false;
  visited.set(course, true);

  const prereqs = courseReq.get(course);

  if (!prereqs) return true;

  for (const prereq of prereqs) {
    const possible = prereqsArePossible(prereq, courseReq, visited);
    if (!possible) return false;
    visited.set(prereq, false);
  }

  return true;
}

console.log(canFinish(2, [[1, 0]]));
console.log(canFinish(2, [[1, 0], [0, 1]]));
console.log(canFinish(3, [[1, 0], [1, 2], [0, 1]]));
