// https://leetcode.com/problems/invert-binary-tree/

//  Definition for a binary tree node.
class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
  }
}


function invertTree(root: TreeNode | null): TreeNode | null {
  if (root) {
    invertTreeDepthFirst(root);
  }

  return root;
};

function invertTreeDepthFirst(root: TreeNode) {
  if (root.left) {
    invertTreeDepthFirst(root.left);
  }

  if (root.right) {
    invertTreeDepthFirst(root.right);
  }

  const newRight = root.left
    ? new TreeNode(root.left.val, root.left.left, root.left.right)
    : null;
  const newLeft = root.right
    ? new TreeNode(root.right.val, root.right.left, root.right.right)
    : null;
  root.left = newLeft;
  root.right = newRight;

  return;
}