// https://leetcode.com/problems/flood-fill/description/

function floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {

  const touchedMap = new Map<string, Boolean>();
  const pixelQueue: number[][] = [];
  const oldColor = image[sr][sc];

  const queuePixel = (row: number, col: number) => {
    const key = `${row},${col}`;
    const touched = touchedMap.get(key);
    if (image[row][col] === oldColor && !touched) {
      touchedMap.set(key, true);
      pixelQueue.push([row, col]);
    }
  }

  queuePixel(sr, sc);

  while (pixelQueue.length > 0) {
    const [pr, pc] = pixelQueue.shift()!;
    image[pr][pc] = color;

    // check the adjacent pixels
    if (pr + 1 < image.length) queuePixel(pr + 1, pc);
    if (pc + 1 < image[pr].length) queuePixel(pr, pc + 1);
    if (pr > 0) queuePixel(pr - 1, pc);
    if (pc > 0) queuePixel(pr, pc - 1);
  }

  return image;
};

console.log(floodFill([[1, 1, 1], [1, 1, 0], [1, 0, 1]],1,1,2))