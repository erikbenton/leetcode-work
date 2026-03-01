// https://leetcode.com/problems/balanced-binary-tree/description/

/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function isBalanced(root: TreeNode | null): boolean {
  return depth(root) > -1;
};

// returns -1 when a node is imbalanced
function depth(root: TreeNode | null): number {
  // base case
  if (root === null) return 0;

  // check the left
  const left = depth(root.left);

  // stop if the left is imbalanced
  if (left === -1) return -1;

  // check the right
  const right = depth(root.right);

  // stop if the right is imbalanced
  if (right === -1) return -1;

  // check the depth difference
  const diff = left - right;
  if (diff < -1 || diff > 1) {
    return -1;
  }

  // if still balanced, max return depth
  return Math.max(left + 1, right + 1);
}

function isBalancedNaive(root: TreeNode | null): boolean {
  let result = true;
  const nodeQueue: TreeNode[] = [];

  if (root !== null) nodeQueue.push(root);

  while (nodeQueue.length > 0 && result) {
    // get the current node
    const currentNode = nodeQueue.shift()!;

    // add its children to the queue
    if (currentNode.right) nodeQueue.push(currentNode.right);
    if (currentNode.left) nodeQueue.push(currentNode.left);

    // calculate the difference in heights for the 2 branches
    const left = calculateHeight(currentNode.left);
    const right = calculateHeight(currentNode.right);
    const diff = left - right;

    /// check that the difference is acceptable
    result = diff >= -1 && diff <= 1;
  }

  return result;
};

function calculateHeight(root: TreeNode | null): number {
  if (root === null) return 0;

  const left = calculateHeight(root.left) + 1;
  const right = calculateHeight(root.right) + 1;

  return Math.max(left, right);
}