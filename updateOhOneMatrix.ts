// https://leetcode.com/problems/01-matrix/

function updateMatrix(mat: number[][]): number[][] {
  // queue for groups of cells to visit
  const cellGroupsToVisit: number[][] = [];
  // copy of init array filled with -1 for unvisited cells
  const res: number[][] = [];
  for (let i = 0; i < mat.length; i++) {
    res.push(Array(mat[i].length).fill(-1));
  }

  // mark all cells with 0s
  // and push them on the queue to visit
  for (let i = 0; i < mat.length; i++) {
    for (let j = 0; j < mat[i].length; j++) {
      if (mat[i][j] === 0) {
        res[i][j] = 0;
        cellGroupsToVisit.push([i, j]);
      }
    }
  }

  // go through all of the cells to visit
  while (cellGroupsToVisit.length > 0) {
    const [row, col] = cellGroupsToVisit.shift()!;

    const newCells = [[row, col + 1], [row, col - 1], [row + 1, col], [row - 1, col]]
      .filter(cell => insideMatrix(cell, mat.length, mat[row].length) && res[cell[0]][cell[1]] === -1);
    for (let [newRow, newCol] of newCells) {
      res[newRow][newCol] = res[row][col] + 1;
      cellGroupsToVisit.push([newRow, newCol]);
    }
  }

  return res;
};

function insideMatrix(position: number[], maxRows: number, maxCols: number): boolean {
  if (position[0] < 0 || position[1] < 0) return false;
  if (position[0] >= maxRows || position[1] >= maxCols) return false;
  return true;
}