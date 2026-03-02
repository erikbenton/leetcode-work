// https://leetcode.com/problems/implement-queue-using-stacks/

class MyQueue {

  queue: number[] = [];

  constructor() {
  }

  push(x: number): void {
    const store: number[] = [];
    while (this.queue.length > 0) {
      const node = this.queue.pop();
      if (node) {
        store.push(node);
      }
    }

    this.queue.push(x);

    while (store.length > 0) {
      const node = store.pop();
      if (node) {
        this.queue.push(node);
      }
    }
  }

  pop(): number {
    return this.queue.pop() ?? 0;
  }

  peek(): number {
    return this.queue[this.queue.length - 1];
  }

  empty(): boolean {
    return this.queue.length === 0;
  }
}

/**
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */