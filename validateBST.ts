// https://leetcode.com/problems/validate-binary-search-tree/description/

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

function isValidBST(root: TreeNode | null): boolean {
  return dfsValidBst(root, Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
};

function dfsValidBst(node: TreeNode | null, min: number, max: number): boolean {
  if (node === null) return true;

  console.log(node.val, min, max);

  if (node.val <= min) return false;
  if (node.val >= max) return false;

  if (!dfsValidBst(node.left, min, max < node.val ? max : node.val)) return false;
  if (!dfsValidBst(node.right, min > node.val ? min : node.val, max)) return false;

  return true;
}