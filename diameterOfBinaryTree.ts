// https://leetcode.com/problems/diameter-of-binary-tree/description/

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

function diameterOfBinaryTree(root: TreeNode | null): number {
  let maxDiameter = 0;

  function nodeBranchDiameter(node: TreeNode | null): number {
    if (node === null) {
      return -1;
    }

    const left = nodeBranchDiameter(node.left) + 1;
    const right = nodeBranchDiameter(node.right) + 1;
    const diameter = left + right;

    // calculate max diameter
    maxDiameter = maxDiameter < diameter ? diameter : maxDiameter

    return left > right ? left : right;;
  }

  nodeBranchDiameter(root);
  return maxDiameter;
};