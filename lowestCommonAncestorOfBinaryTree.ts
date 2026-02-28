// https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/

// Definition for a binary tree node.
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

function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
  if (p === null) return null;
  if (q === null) return null;

  const max = Math.max(p.val, q.val);
  const min = Math.min(p.val, q.val);

  // find the LCA
  const lca = depthFirstSearchRange(root, min, max);

  // if (lca === null) return null;

  // p & q are guaranteed to be in the BST
  // // validate it has both p & q
  // const left = depthFirstSearch(lca, min);

  // if (left === null) return null;

  // const right = depthFirstSearch(lca, max);

  // if (right === null) return null;

  return lca;
};

// function depthFirstSearch(root: TreeNode | null, target: number): TreeNode | null {
//   if (root === null) return null;
//   if (root.val === target) return root;

//   if (root.val > target) {
//     return depthFirstSearch(root.left, target);
//   } else {
//     return depthFirstSearch(root.right, target);
//   }
// }

function depthFirstSearchRange(root: TreeNode | null, min: number, max: number): TreeNode | null {
  if (root === null) return null;
  if (min <= root.val && root.val <= max) return root;

  if (root.val > min) {
    return depthFirstSearchRange(root.left, min, max);
  } else {
    return depthFirstSearchRange(root.right, min, max);
  }
}