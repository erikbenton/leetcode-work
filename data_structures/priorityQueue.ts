type QueueNode = {
  value: number
  priority: number
}

class PriorityQueue {
  heap: QueueNode[]
  constructor() {
    this.heap = [];
  }

  enqueue(value: number, priority?: number) {
    const newNode = { value, priority: priority ?? value };
    this.heap.push(newNode);
    let currentIndex = this.heap.length - 1;

    while (currentIndex > 0 && this.getParent(currentIndex).priority > newNode.priority) {
      // swap the nodes
      const parentIndex = this.getParentIndex(currentIndex);
      this.swap(currentIndex, parentIndex);
      currentIndex = parentIndex;
    }
  }

  dequeue(): QueueNode | null {
    if (this.heap.length === 0) return null;

    const result = { ...this.heap[0] };

    this.heap[0] = { ...this.heap[this.heap.length - 1] };
    this.heap.pop();
    let currentIndex = 0;
    while (this.hasLeftChild(currentIndex)) {
      const currentNode = this.heap[currentIndex];
      const left = this.getLeftChild(currentIndex)!;
      let min = left;
      let swapIndex = this.getLeftChildIndex(currentIndex);
      const right = this.getRightChild(currentIndex);
      if (right !== null) {
        min = left.priority < right.priority ? left : right;
        swapIndex = left.priority < right.priority
          ? this.getLeftChildIndex(currentIndex)
          : this.getRightChildIndex(currentIndex);
      }
      if (min.priority < currentNode.priority) {
        this.swap(currentIndex, swapIndex);
      }
      currentIndex = swapIndex;
    }


    return result;
  }

  peek(): QueueNode | null {
    return this.heap.length !== 0 ? this.heap[0] : null;
  }

  getParentIndex(childIndex: number): number {
    return Math.floor((childIndex - 1) / 2);
  }

  getParent(index: number): QueueNode {
    return this.heap[this.getParentIndex(index)];
  }

  getLeftChildIndex(parentIndex: number) {
    return 2 * parentIndex + 1;
  }

  getRightChildIndex(parentIndex: number) {
    return 2 * parentIndex + 2;
  }

  getRightChild(index: number): QueueNode | null {
    return (this.heap.length !== 0 && this.hasRightChild(index))
      ? this.heap[this.getRightChildIndex(index)]
      : null;
  }

  getLeftChild(index: number): QueueNode | null {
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

const priorityQ = new PriorityQueue();

priorityQ.enqueue(32);
priorityQ.enqueue(45);
priorityQ.enqueue(12);
priorityQ.enqueue(65, 1);
priorityQ.enqueue(85);

priorityQ.print();

console.log('peek', priorityQ.peek());
console.log('dequeue', priorityQ.dequeue());
console.log('peek', priorityQ.peek());
console.log('dequeue', priorityQ.dequeue());
console.log('peek', priorityQ.peek());
console.log('dequeue', priorityQ.dequeue());

priorityQ.print();