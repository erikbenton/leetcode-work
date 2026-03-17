// https://leetcode.com/problems/binary-tree-level-order-traversal/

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

type NodeDepth = {
  node: TreeNode,
  depth: number
}

function levelOrder(root: TreeNode | null): number[][] {
  const res: number[][] = [];
  if (root === null) return res;
  res.push([root.val]);
  let children: number[] = [];
  let currentDepth = 0;
  const queue: NodeDepth[] = [{ node: root, depth: currentDepth }];
  while (queue.length > 0) {
    const { node, depth } = queue.shift()!;

    if (depth !== currentDepth) {
      currentDepth = depth;
      res.push(children);
      children = [];
    }

    if (node.left) {
      queue.push({ node: node.left, depth: depth + 1 });
      children.push(node.left.val);
    }
    if (node.right) {
      queue.push({node: node.right, depth: depth + 1 });
      children.push(node.right.val);
    }
  }

  if (children.length) res.push(children);

  return res;
};