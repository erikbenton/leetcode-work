// https://leetcode.com/problems/min-stack/description/

class StackNode {
  val: number;
  currentMin: number;
  next: StackNode | null;
  prev: StackNode | null;

  constructor(val: number, currentMin: number, next: StackNode | null = null, prev: StackNode | null = null) {
    this.val = val;
    this.currentMin = currentMin;
    this.next = next;
    this.prev = prev;
  }
}

class MinStack {
  root: StackNode;
  last: StackNode;

  constructor() {
    this.root = new StackNode(0, Number.MAX_SAFE_INTEGER);
    this.last = this.root;
  }

  push(val: number): void {
    const currentMin = this.getMin();
    const newNode = new StackNode(val, currentMin < val ? currentMin : val);
    newNode.prev = this.last;
    this.last.next = newNode;
    this.last = newNode;
  }

  pop(): void {
    if (this.last.prev) {
      this.last.prev.next = null;
      this.last = this.last.prev;
    }
  }

  top(): number {
    return this.last.val
  }

  getMin(): number {
    return this.last.currentMin;
  }
}

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(val)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */