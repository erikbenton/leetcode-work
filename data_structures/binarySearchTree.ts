// class TreeNode {
//   val: number
//   left: TreeNode | null
//   right: TreeNode | null
//   constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
//     this.val = (val === undefined ? 0 : val)
//     this.left = (left === undefined ? null : left)
//     this.right = (right === undefined ? null : right)
//   }
// }

class BinarySearchTree {
  root: TreeNode | null;

  constructor() {
    this.root = null;
  }

  insert(value: number) {
    const newNode = new TreeNode(value);
    if (this.root === null) {
      this.root = newNode;
      return;
    }

    let currentNode = this.root;
    while (true) {
      if (value < currentNode.val) {
        if (currentNode.left === null) {
          currentNode.left = newNode;
          return;
        }
        // continue to the left
        currentNode = currentNode.left;
      } else {
        if (currentNode.right === null) {
          currentNode.right = newNode;
          return;
        }
        // continue to the right
        currentNode = currentNode.right;
      }
    }
  }

  lookup(value: number): TreeNode | null {
    let node = this.root;
    while (node !== null && node.val !== value) {
      node = value < node.val ? node.left : node.right;
    }

    return node;
  }

  print() {
    const nodeQueue: (TreeNode | null)[] = [this.root];
    while (nodeQueue.length > 0) {
      const node = nodeQueue.shift()!;
      if (node !== null) {
        console.log(node.val);
        nodeQueue.push(node.left, node.right);
      }
    }
  }

  traverse(node: TreeNode | null): TreeNode | null {
    if (node === null) return node;
    const tree = new TreeNode(node.val);
    tree.left = node.left === null ? null : this.traverse(node.left);    
    tree.right = node.right === null ? null : this.traverse(node.right);
    return tree;
  }
}

const tree = new BinarySearchTree();

tree.insert(9);
tree.insert(4);
tree.insert(6);
tree.insert(20);
tree.insert(8);
tree.insert(170);
tree.insert(15);
tree.insert(1);
console.log(JSON.stringify(tree.traverse(tree.root)));
tree.print();
console.log(tree.lookup(170));