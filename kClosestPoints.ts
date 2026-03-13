// https://leetcode.com/problems/k-closest-points-to-origin/

function kClosest(points: number[][], k: number): number[][] {
  if (points.length <= k) {
    return points;
  }

  const priorityQ = new PriorityQueueMax();

  for (let [x, y] of points) {
    const distance = x * x + y * y;
    priorityQ.enqueue([x, y], distance);
    if (priorityQ.heap.length > k) {
      priorityQ.dequeue();
    }
  }

  return priorityQ.heap.map(node => node.coords);
};

type PriorityNode = {
  coords: number[]
  priority: number
}

class PriorityQueueMax {
  heap: PriorityNode[]
  constructor() {
    this.heap = [];
  }

  enqueue(coords: number[], priority: number) {
    const newNode = { coords, priority };
    this.heap.push(newNode);
    let currentIndex = this.heap.length - 1;

    while (currentIndex > 0 && this.getParent(currentIndex).priority < newNode.priority) {
      // swap the nodes
      const parentIndex = this.getParentIndex(currentIndex);
      this.swap(currentIndex, parentIndex);
      currentIndex = parentIndex;
    }
  }

  dequeue(): PriorityNode | null {
    if (this.heap.length === 0) return null;

    const result = { ...this.heap[0] };

    this.heap[0] = { ...this.heap[this.heap.length - 1] };
    this.heap.pop();
    let currentIndex = 0;
    while (this.hasLeftChild(currentIndex)) {
      const currentNode = this.heap[currentIndex];
      const left = this.getLeftChild(currentIndex)!;
      let max = left;
      let swapIndex = this.getLeftChildIndex(currentIndex);
      const right = this.getRightChild(currentIndex);
      if (right !== null) {
        max = left.priority > right.priority ? left : right;
        swapIndex = left.priority > right.priority
          ? this.getLeftChildIndex(currentIndex)
          : this.getRightChildIndex(currentIndex);
      }
      if (max.priority > currentNode.priority) {
        this.swap(currentIndex, swapIndex);
      }
      currentIndex = swapIndex;
    }


    return result;
  }

  peek(): PriorityNode | null {
    return this.heap.length !== 0 ? this.heap[0] : null;
  }

  getParentIndex(childIndex: number): number {
    return Math.floor((childIndex - 1) / 2);
  }

  getParent(index: number): PriorityNode {
    return this.heap[this.getParentIndex(index)];
  }

  getLeftChildIndex(parentIndex: number) {
    return 2 * parentIndex + 1;
  }

  getRightChildIndex(parentIndex: number) {
    return 2 * parentIndex + 2;
  }

  getRightChild(index: number): PriorityNode | null {
    return (this.heap.length !== 0 && this.hasRightChild(index))
      ? this.heap[this.getRightChildIndex(index)]
      : null;
  }

  getLeftChild(index: number): PriorityNode | null {
    return this.heap.length !== 0 ? this.heap[this.getLeftChildIndex(index)] : null;
  }

  hasLeftChild(parentIndex: number): boolean {
    return this.getLeftChildIndex(parentIndex) < this.heap.length;
  }

  hasRightChild(parentIndex: number): boolean {
    return this.getRightChildIndex(parentIndex) < this.heap.length;
  }

  swap(src: number, trg: number) {
    const temp = { ...this.heap[src] };
    this.heap[src] = { ...this.heap[trg] };
    this.heap[trg] = { ...temp };
  }

  print() {
    console.log(this.heap);
  }
}